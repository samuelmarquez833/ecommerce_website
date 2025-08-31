
const passport = require("passport");

exports.validateRegister = (req, res, next) => {
    const { alias, password } = req.body;
    
    if (!alias || alias.trim() === '' || alias.length < 3) {
        return res.status(400).json({ error: 'Alias inválido o muy corto' });
    }
    if (!password || password.trim() === '' || password.length < 6) {
        return res.status(400).json({ error: 'Contraseña inválida o muy corta' });
    }
    next();
};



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