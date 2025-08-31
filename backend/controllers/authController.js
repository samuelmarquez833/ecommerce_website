// controllers/authController.js
const authService = require('../services/authService');

exports.register = async (req, res) => {
  const { alias, password } = req.body;
  try {

    const user = await authService.registerUser(alias, password);
    
    req.login(user, (err) => {
      if (err) return next(err);
      return res.status(200).json({message: "Registro exitoso y sesión iniciada", user: req.user});
    });

  } catch (err) {
    if (err.code === 'USER_EXISTS') {
      return res.status(401).json({ error: 'Ya existe un usuario con este alias' });
    }
    if (err.code === 'DB_ERROR') {
      return res.status(500).json({ error: 'Error en la base de datos' });
    }
    res.status(500).json({ error: 'Error desconocido' });
  }
};













// ✅ Logout con passport
exports.logout = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ message: "Sesión cerrada" });
    });
  });
};

/* 
❌ Versión manual de login (comentada, solo de referencia):

exports.login = async (req, res) => {
  try {
    const { alias, password } = req.body;

    if (!alias || !password) {
      return res.status(400).json({ error: 'Alias and password are required' });
    }

    const user = await authService.login(alias, password);

    // Antes: guardabas manualmente en la sesión
    req.session.userId = user.userId;
    req.session.username = user.username;

    return res.status(200).json({ message: 'Login exitoso.' });
  } catch (err) {
    console.error(err);

    switch (err.code) {
      case 'USER_NOT_EXISTS':
        return res.status(404).json({ error: err.message });
      case 'WRONG_CREDENTIALS':
        return res.status(401).json({ error: err.message });
      default:
        return res.status(500).json({ error: 'Unexpected error' });
    }
  }
};
*/
