const productService = require('../services/productService');
const path = require('path');



exports.createProduct = async (req, res) => {
    const {title, price, description} = req.body;
    try{
        const userId = req.session.passport.user;
        await productService.createProduct(userId, title, price, description);
        res.json({ mensaje: 'Product registered with success' });
    } catch (err){
        if(err.code == 'USER_NOT_EXISTS'){
            return res.status(401).json({ error: 'Error grave' });
        }
    }
}

exports.getAllProducts = async (req, res) => {
    try{
        const result =  await productService.getAllProducts();
        //console.log(result);

        res.status(200).json(result);
    } catch(err){
        console.log(err);

        if (err.code == 'DB_ERROR'){
            return res.status(500).json({ error: 'Database error occurred' });
        } else {
            return res.status(500).json({ error: 'Unexpected error' });
        }        
    }
}


exports.getProduct = async (req, res) => {
    const {product_title} = req.params; 
    try{
        const result = await productService.getProduct(product_title);
        res.status(200).json(result);

    } catch(err){
        console.log(err);

        if (err.code == 'DB_ERROR'){
            return res.status(500).json({ error: 'Database error occurred' });
        } else {
            return res.status(500).json({ error: 'Unexpected error' });
        }        
    }
}