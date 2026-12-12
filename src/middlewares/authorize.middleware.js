export const authorizeRoles = (...allowedRoles) => {
  const returnFunction = (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ status: 'error', message: 'No autenticado' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'No tenes permisos para realizar esta accion',
      });
    }

    next();
  };
  return returnFunction;
};

// export const authorizesRoles =
//   (...allowedRoles) =>
//   (req, res, next) => {
//     if (!req.user) {
//       return res.status(401).json({ status: 'error', message: 'No autenticado' });
//     }

//     if (!allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({
//         status: 'error',
//         message: 'No tenes permisos para realizar esta accion',
//       });
//     }

//     next();
//   };

// return implicito
