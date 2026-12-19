import { Ticket } from "../models/Ticket.js";

export class TicketsDAO {
  static findById = async (id) => {
    return await Ticket.findById(id);
  };

  static findOne = async (filter) => {
    return await Ticket.findOne(filter);
  };
  static findByUser = async (userId) => {
    return await Ticket.find({ user: userId }).populate(
      "event",
      "title date location",
    );
  };

  static findByEvent = async (eventId) => {
    return await Ticket.find({ event: eventId }).populate(
      "user",
      "first_name last_name email",
    );
  };

  static create = async (ticketData) => {
    return await Ticket.create(ticketData);
  };

  static countReserved = async (eventId) => {
    // Ejecutamos una agregacion sobre la coleccion tickets

    const result = await Ticket.aggregate([
      //Primer paso filtramos los documentos
      {
        $match: {
          //Buscamos unicamente los ticjets del evento recibido
          event: eventId,
          //Solo traemos los tickets confirmados o pendientes
          status: { $in: ["confirmed", "pending"] },
        },
      },

      {
        //Agrupamos los documentos encontrados
        $group: {
          //Agrupamos los tickets por el ID del evento
          _id: "$event",

          //Sumamos el campo quantity de todos los tickets que pasaron por la etapa anterior

          totalReserved: { $sum: "$quantity" },
        },
      },
    ]);

    // Si existen resultados, devolvemos el total reservado.
    //Si no existen ticjets, devolvemos 0.
    return result[0]?.totalReserved || 0;
  };

  static cancelById = async (id) => {
    // Solo actualizamos si sigue activo.
    return await Ticket.findOneAndUpdate(
      { _id: id, status: { $in: ["confirmed", "pending"] } },
      { status: "cancelled", cancelledAt: new Date() },
      { returnDocument: "after", runValidators: true },
    );
  };
}
