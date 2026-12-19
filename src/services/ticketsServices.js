import mongoose from "mongoose";
import { TicketsRepository } from "../repositories/tickets.repository.js";
import { EventsRepository } from "../repositories/events.repository.js";
import { MailService } from "./mailServices.js";
import { generateTicketCode } from "../utils/ticketCode.js";

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export class TicketsService {
  static create = async (eventId, body, user) => {
    if (!mongoose.isValidObjectId(eventId)) {
      throw createServiceError("Id de evento invalido", 400);
    }

    const { quantity = 1 } = body ?? {};
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw createServiceError(
        "La cantidad debe ser un numero entero mayor a 0",
        400,
      );
    }
    const event = await EventsRepository.findById(eventId);
    if (!event) {
      throw createServiceError("Evento no encontrado", 404);
    }

    if (event.status !== "published") {
      throw createServiceError(
        "El evento no esta disponible para inscripciones",
        400,
      );
    }

    if (event.date <= new Date()) {
      throw createServiceError("El evento ya comenzo o finalizo", 400);
    }

    const existingTicket = await TicketsRepository.findOne({
      user: user._id,
      event: event._id,
      status: { $in: ["confirmed", "pending"] },
    });
    if (existingTicket) {
      throw createServiceError(
        "Ya tenes una inscripcion activa para este evento",
        409,
      );
    }

    // Sumamos lugares reservados, no la cantidad de documentos.
    const reserved = await TicketsRepository.countReserved(event._id);
    const available = event.capacity - reserved;

    if (quantity > available) {
      throw createServiceError("No hay cupos suficientes disponibles", 400);
    }
    const ticket = await TicketsRepository.create({
      user: user._id,
      event: event._id,
      quantity,
      reservationCode: generateTicketCode(),
      status: "confirmed",
    });

    try {
      await MailService.sendTicketConfirmationEmail({
        to: user.email,
        userName: user.first_name,
        eventTitle: event.title,
        ticketCode: ticket.reservationCode,
      });
    } catch (error) {
      console.error(
        "No se pudo enviar el email de confirmacion:",
        error.message,
      );
    }

    return ticket;
  };

  static getMyTickets = async (user) => {
    return await TicketsRepository.findByUser(user._id);
  };

  static getByEvent = async (eventId, user) => {
    if (!mongoose.isValidObjectId(eventId)) {
      throw createServiceError("Id de evento invalido", 400);
    }

    const event = await EventsRepository.findById(eventId);
    if (!event) {
      throw createServiceError("Evento no encontrado", 404);
    }

    if (
      user.role !== "admin" &&
      (user.role !== "organizer" ||
        String(event.createdBy) !== String(user._id))
    ) {
      throw createServiceError(
        "No tenes permisos para ver los tickets de este evento",
        403,
      );
    }

    return await TicketsRepository.findByEvent(event._id);
  };

  static cancel = async (ticketId, user) => {
    if (!mongoose.isValidObjectId(ticketId)) {
      throw createServiceError("Id de ticket invalido", 400);
    }

    const ticket = await TicketsRepository.findById(ticketId);
    if (!ticket) {
      throw createServiceError("Ticket no encontrado", 404);
    }

    if (String(ticket.user) !== String(user._id) && user.role !== "admin") {
      throw createServiceError(
        "No tenes permisos para cancelar este ticket",
        403,
      );
    }

    if (ticket.status === "cancelled") {
      throw createServiceError("El ticket ya esta cancelado", 400);
    }

    const event = await EventsRepository.findById(ticket.event);
    if (!event) {
      throw createServiceError("Evento no encontrado", 404);
    }

    if (event.status === "finished" || event.date <= new Date()) {
      throw createServiceError(
        "No se puede cancelar una inscripcion de un evento iniciado o finalizado",
        400,
      );
    }

    const cancelledTicket = await TicketsRepository.cancelById(ticket._id);
    if (!cancelledTicket) {
      throw createServiceError("El ticket ya esta cancelado", 400);
    }
    // Agregar el envio de email para evento cancelado.
    return cancelledTicket;
  };
}
