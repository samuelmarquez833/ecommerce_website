const cartService = require('../services/cartService');


exports.addCart = async (req, res) => {
      const {producto} = req.body;

    try{

        const userId = req.session.passport.user;

        await cartService.addCart(userId, producto);
        return res.status(200).json({ mensaje: 'Added to the cart with success' });   


    } catch(err){
        console.log(err);

        if (err.code == 'DB_ERROR'){
            return res.status(500).json({ error: 'Database error occurred' });
        } else {
            return res.status(500).json({ error: 'Unexpected error' });
        }        
    }
} 