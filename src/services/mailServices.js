import { config } from "../config/config.js";
import { transporter } from "../config/mailer.config.js";

export class MailService {
  static sendTicketConfirmationEmail = async ({
    to,
    userName,
    eventTitle,
    ticketCode,
  }) => {
    validateMailConfig();

    return await transporter.sendMail({
      from: config.mailFrom,
      to,
      subject: "Confirmacion de inscripcion",
      text: `Hola ${userName}, tu inscripcion al evento "${eventTitle}" fue confirmada. Codigo de reserva: ${ticketCode}`,
    });
  };
}
//Agregar funcion para enviar email evnto cancelado.
const validateMailConfig = () => {
  if (
    !config.mailHost ||
    !config.mailPort ||
    !config.mailUser ||
    !config.mailPass ||
    !config.mailFrom
  ) {
    throw new Error("Faltan variables de entorno de email");
  }
};
