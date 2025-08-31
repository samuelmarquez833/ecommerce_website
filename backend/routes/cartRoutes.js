
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

const { isAuthenticated } = require('../middlewares/validateAuth');


router.post('/add', isAuthenticated, cartController.addCart);

module.exports = router;

