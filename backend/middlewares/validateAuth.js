const passport = require("passport");



exports.isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    // Passport ya puso req.user
    return next();
  } else {

    return res.status(401).json({
      error: 'Acceso no autorizado. Por favor, inicia sesión.'
    });
  }
};