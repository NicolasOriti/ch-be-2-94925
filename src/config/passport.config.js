import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy } from "passport-jwt";
import mongoose from "mongoose";

import { config } from "./config.js";
import { SessionsService } from "../services/sessionsServices.js";
import { createHash, isValidPassword } from "../utils/hash.js";

passport.use(
  "register",
  new LocalStrategy(
    { usernameField: "email", passReqToCallback: true },
    async (req, email, password, done) => {
      try {
        const { first_name, last_name } = req.body ?? {};

        if (
          typeof first_name !== "string" ||
          !first_name.trim() ||
          typeof last_name !== "string" ||
          !last_name.trim() ||
          typeof email !== "string" ||
          !email.trim() ||
          typeof password !== "string" ||
          !password.trim()
        ) {
          return done(null, false, {
            statusCode: 400,
            message: "Faltan campos obligatorios o son invalidos",
          });
        }
        const normalizedEmail = email.trim().toLowerCase();

        //Verificamos formato basico
        const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

        if (!emailRegex.test(normalizedEmail)) {
          return done(null, false, {
            statusCode: 400,
            message: "Formato de email invalido",
          });
        }

        if (password.length < 8) {
          return done(null, false, {
            statusCode: 400,
            message: "La contraseña debe tener al menos 8 caracteres",
          });
        }
        const existingUser = await SessionsService.findByEmail(normalizedEmail);
        if (existingUser) {
          return done(null, false, {
            statusCode: 400,
            message: "El email ya esta registrado",
          });
        }

        const hashedPassword = await createHash(password);
        const newUser = await SessionsService.create({
          first_name: first_name.trim(),
          last_name: last_name.trim(),
          email: normalizedEmail,
          password: hashedPassword,
          role: "user",
        });

        return done(null, newUser);
      } catch (error) {
        if (error.code === 11000) {
          return res.status(409).json({
            status: "error",
            message: "El email ya esta registrado",
          });
        }
        return done(error);
      }
    },
  ),
);

passport.use(
  "login",
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        if (
          typeof email !== "string" ||
          !email.trim() ||
          typeof password !== "string" ||
          !password
        ) {
          return done(null, false, { message: "Credenciales invalidas" });
        }
        const normalizedEmail = email.trim().toLowerCase();
        const user = await SessionsService.findByEmail(normalizedEmail);
        const validPassword = user
          ? await isValidPassword(password, user.password)
          : false;

        if (!validPassword) {
          return done(null, false, { message: "Credenciales invalidas" });
        }
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

const cookieExtractor = (req) => {
  return req?.cookies?.currentUser ?? null;
};
if (!config.jwtSecret) {
  throw new Error("JWT_SECRET no esta definida en el .env");
}

passport.use(
  "current",
  new JwtStrategy(
    {
      jwtFromRequest: cookieExtractor,
      secretOrKey: config.jwtSecret,
      algorithms: ["HS256"],
    },
    async (jwtPayload, done) => {
      try {
        if (!mongoose.isValidObjectId(jwtPayload.id)) {
          return done(null, false);
        }
        const user = await SessionsService.findById(jwtPayload.id);
        if (!user) {
          return done(null, false);
        }
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

// Google, github, facebook
