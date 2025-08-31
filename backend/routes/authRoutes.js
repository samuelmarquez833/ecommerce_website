const express = require('express');
const router = express.Router(); // correcto
const passport = require("passport");
const path = require("path");
const authController = require('../controllers/authController');
const { validateRegister } = require('../middlewares/validateAuth');

// ────────── GET ──────────

// Login page
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '/../../front-end/login.html'));
  res.sendFile(path.join(__dirname, '/../public'));
});

// Register page
router.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, '/../../front-end/register.html'));
  res.sendFile(path.join(__dirname, '/../public'));
});

// ────────── POST ──────────

// Register usando tu service + middleware de validación
router.post('/register', validateRegister, authController.register);

// Login usando Passport
router.post(
  '/login',
  passport.authenticate("local"),
  (req, res) => {
    res.json({ message: "Login exitoso", user: req.user });
  }
);

// Logout
router.post('/logout', authController.logout);

// Ruta protegida
router.get('/profile', (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "No autorizado" });
  }
  res.json({ message: "Perfil de usuario", user: req.user });
});

module.exports = router;
