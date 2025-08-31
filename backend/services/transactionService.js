const client = require('../database');


exports.getProduct = async(userId, vendedor_alias, producto, price) => {

    try{



        const seller_info = await client.query('SELECT * FROM users WHERE alias = ($1)', [vendedor_alias]);
        const seller_id =  seller_info.rows[0]?.id;

        let seller_balance = parseFloat(seller_info.rows[0]?.balance) || 0;
        seller_balance = Number(seller_balance);

        const product_info = await client.query('SELECT id FROM products WHERE title = ($1)', [producto]);
        const product_id = product_info.rows[0]?.id;

        seller_balance += parseFloat(price); // ✅ forzamos a número
        const transaction_date = new Date();


        await client.query('INSERT INTO transactions(transaction_date, buyer_id, seller_id, product_id, precio) VALUES($1, $2, $3, $4, $5)', [transaction_date, userId, seller_id, product_id, price]);
        await client.query('UPDATE users SET balance = ($1) WHERE id = ($2)', [seller_balance, seller_id]);   
        return { mensaje: 'Bought successfully' };

    } catch(e){
    
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}