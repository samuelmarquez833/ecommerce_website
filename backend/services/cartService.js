const client = require('../database');


exports.addCart = async (userId, producto) => {

    try{
        const product_data = await client.query('SELECT id FROM products WHERE title = ($1)', [producto]);
        const product_id = product_data.rows[0].id;
        
        const cart_data = await client.query('SELECT id FROM carts WHERE user_id = ($1)', [userId]);
        const cart = cart_data.rows[0];


        if(cart){
        const cart_id = cart.id;
        const catidad_data = await client.query('SELECT quantity FROM cart_items WHERE cart_id = ($1) AND product_id = ($2) ', [cart_id, product_id]);
        const cantidad = catidad_data.rows[0];

        if (cantidad){
            client.query('UPDATE cart_items SET quantity = quantity + 1 WHERE cart_id = ($1) AND product_id = ($2) ', [cart_id, product_id]);
            return {mensaje: 'aniadimos otra mismo producto, ahroa la cantidad, tuvo que haber aumentado'};
        } else {
            client.query('INSERT INTO cart_items(cart_id, product_id) VALUES($1, $2)', [cart_id, product_id]);
            return{ mensaje: 'aniadimos al carrito de forma exitosa' };
        }   

        } else{
            client.query('INSERT INTO carts(user_id) VALUES($1)', [userId]);
            const cart_data = await client.query('SELECT id FROM carts WHERE user_id = ($1)', [userId]);
            const cart = cart_data.rows[0];
            const cart_id = cart.id;
            client.query('INSERT INTO cart_items(cart_id, product_id) VALUES($1, $2)', [cart_id, product_id]);
            return{ mensaje: 'aniadimos al carrito de forma exitosa' };
        }





    } catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }


}