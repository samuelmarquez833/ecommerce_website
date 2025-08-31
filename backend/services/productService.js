const client = require('../database');


exports.createProduct =  async (userId, title, price, description) => {

    try{

    if (!userId){
        const error = new Error('Hay un problema relacioando con le usuario y la sesion');
        error.code = 'USER_NOT_EXISTS';
        throw error;
    }
        await client.query('INSERT INTO products(title, description, price, user_id) VALUES($1, $2, $3, $4)', [title, description, price, userId]);
        return { mensaje: 'Product created with success' };      
    }   catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}




exports.getAllProducts = async () => {
    try{
        const result = await client.query('SELECT * FROM products');
        return result.rows;
    }catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}












































exports.getProduct = async (product_title) => {
    try{
        const result = await client.query('SELECT * FROM products WHERE title = $1', [product_title]);
        const seller_id = result.rows[0].user_id;
        const seller_name = await client.query('SELECT alias FROM users WHERE id = $1', [seller_id]);
        return {producto: result.rows, seller_alias: seller_name.rows};
    }catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}
