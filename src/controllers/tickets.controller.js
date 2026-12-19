import { TicketsService } from "../services/ticketsServices.js";

export class TicketsController {
  static create = async (req, res) => {
    try {
      const ticket = await TicketsService.create(
        req.params.eid,
        req.body,
        req.user,
      );
      res.status(201).json({
        status: "success",
        message: "Inscripcion realizada correctamente",
        payload: ticket,
      });
    } catch (error) {
      const statusCode = error.statusCode ?? 500;
      if (statusCode === 500) console.error(error);
      res.status(statusCode).json({
        status: "error",
        message: error.statusCode
          ? error.message
          : "Error interno del servidor",
      });
    }
  };

  static getMyTickets = async (req, res) => {
    try {
      const tickets = await TicketsService.getMyTickets(req.user);
      res.status(200).json({ status: "success", payload: tickets });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ status: "error", message: "Error interno del servidor" });
    }
  };

  static getByEvent = async (req, res) => {
    try {
      const tickets = await TicketsService.getByEvent(req.params.eid, req.user);
      res.status(200).json({ status: "success", payload: tickets });
    } catch (error) {
      const statusCode = error.statusCode ?? 500;
      if (statusCode === 500) console.error(error);
      res.status(statusCode).json({
        status: "error",
        message: error.statusCode
          ? error.message
          : "Error interno del servidor",
      });
    }
  };

    static cancel = async (req, res) => {
    try {
      const ticket = await TicketsService.cancel(req.params.tid, req.user);
      res.status(200).json({
        status: 'success',
        message: 'Inscripcion cancelada correctamente',
        payload: ticket,
      });
    } catch (error) {
      const statusCode = error.statusCode ?? 500;
      if (statusCode === 500) console.error(error);
      res.status(statusCode).json({
        status: 'error',
        message: error.statusCode ? error.message : 'Error interno del servidor',
      });
    }
  };
}
