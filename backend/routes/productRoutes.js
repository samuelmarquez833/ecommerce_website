// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const path = require('path');

const { isAuthenticated } = require('../middlewares/validateAuth');


router.get('/venderPage', (req, res) => {
  res.sendFile(require('path').join(__dirname, '/../../front-end/vender.html'));
});

router.post('/vender', isAuthenticated, productController.createProduct);

router.get('/products', (req, res) => {
  res.sendFile(path.join(__dirname, '../../front-end/products.html'));
});


router.get('/api/products', productController.getAllProducts);




router.get('/closerLook', (req, res) => {
  res.sendFile(path.join(__dirname, '../../front-end/product.html'));
});

router.get('/specific/:product_title', productController.getProduct);





router.get('/purchase', (req, res) => {
  res.sendFile(path.join(__dirname, '../../front-end/purchase.html'));
});




module.exports = router;


