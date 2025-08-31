// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const path = require('path');

const { isAuthenticated } = require('../middlewares/validateAuth');

// Ruta para crear producto

router.get('/panelPage', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../../front-end/profile_panel.html'));
});

router.get('/info/userPanel/', isAuthenticated, userController.getPanel);

router.put('/changePassWord', isAuthenticated, userController.changePassword);

router.put('/changeUserName', isAuthenticated, userController.changeUsername);

router.get('/sellingsPage', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../../front-end/sellingsPanel.html'));
});


router.get('/info/sellingsPanel', isAuthenticated, userController.sellingsPanel);


module.exports = router;


