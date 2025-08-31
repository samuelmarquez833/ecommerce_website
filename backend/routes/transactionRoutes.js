
const express = require('express');
const router = express.Router();
const transactionController  = require('../controllers/transactionController');

const { isAuthenticated } = require('../middlewares/validateAuth');


router.post('/complete', isAuthenticated, transactionController.getProduct);

module.exports = router;
