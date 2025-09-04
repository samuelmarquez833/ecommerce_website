const productService = require('../services/transactionService');


exports.getProduct = async (req, res) => {
    const{vendedor_alias, producto, price} = req.body;

    try{z
        const userId = req.session.passport.user;
        await productService.getProduct(userId, vendedor_alias, producto, price);
        return res.status(200).json({ mensaje: 'Compra registrada con exito' });   


    } catch(err){
        console.log(err);

        if (err.code == 'DB_ERROR'){
            return res.status(500).json({ error: 'Database error occurred' });
        } else {
            return res.status(500).json({ error: 'Unexpected error' });
        }        
    }
} 