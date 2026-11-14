import { config } from "../config/config.js";
import { SessionsService } from "../services/sessionsServices.js";
import { generateToken } from "../utils/jwt.js";

export class SessionsController {
  static register = async (req, res) => {
    const user = req.user;

    //Respondemos 201 porque se creo un recurso
    res.status(201).json({
      status: "succes",
      payload: {
        id: String(user._id),
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        role: user.role,
      },
    });
  };

  static login = async (req, res) => {
    const token = generateToken({
      id: String(req.user._id),
      email: req.user.email,
      role: req.user.role,
    });

    res.cookie("currentUser", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: config.nodeEnv === "production",
      maxAge: 60 * 60 * 1000, // 1 hora en milisegundos
    });
    res.status(200).json({ status: "success", message: "Login Correcto" });
  };

  static current = (req, res) => {
    res.status(200).json({
      status: "success",
      payload: {
        id: String(req.user._id),
        email: req.user.email,
        role: req.user.role,
      },
    });
  };

  static logout = (req, res) => {
    res.clearCookie("currentUser", {
      httpOnly: true,
      sameSite: "lax",
      secure: config.nodeEnv === "production",
    });

    res.status(200).json({ status: "succes", message: "Logout correcto" });
  };
}
