import passport from "passport";

export const passportAuth = (strategy) => (req, res, next) => {
  passport.authenticate(strategy, { session: false }, (e, user, info) => {
    if (e) return next(e);

    if (!user) {
      if (strategy === "login") {
        return res.status(401).json({
          status: "error",
          message: "Credenciales invalidas",
        });
      }

      if (strategy === "current") {
        return res.status(401).json({
          status: "error",
          message: "No autorizado",
        });
      }

      const statusCode = info?.statusCode ?? 400;
      const message =
        info?.message === "Missing credentials"
          ? "Faltan campos obligartorios o son invalidos"
          : (info?.message ?? "No se pudo registrar el usuario");

      return res.status(statusCode).json({ status: "error", message });
    }
    req.user = user;
    next();
  })(req, res, next);
};
