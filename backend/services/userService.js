const client = require('../database');
const bcrypt = require('bcrypt');
const saltRounds = 10;


exports.getPanel =  async (userId) => {
    try{
        
    const transaction_data = await client.query('SELECT transaction_date, seller_id, product_id, precio FROM transactions WHERE buyer_id = ($1) ', [userId]);
    const evaluacion = transaction_data.rows[0];
    
    let transactions = [];

    if(evaluacion){
      transactions = transaction_data.rows;
      for (let i = 0; i < transactions.length; i++){
        const product_name_data = await client.query('SELECT title FROM products WHERE id = ($1)', [transactions[i].product_id]);
        const product_name = product_name_data.rows[0].title;
        transactions[i].product_id = product_name;      
        const seller_name_data = await client.query('SELECT alias FROM users WHERE id = ($1)', [transactions[i].seller_id]);
        const seller_name = seller_name_data.rows[0].alias;
        transactions[i].seller_id = seller_name;
      }
    } else {
      transactions = 'No hay ninguna transaccion';
    }


    const cart_id_data = (await client.query('SELECT id FROM carts WHERE user_id = ($1)', [userId])).rows[0];    
    //console.log(cart_id_data);
    let saved_products = [];
    if(cart_id_data){
      const cart_id = cart_id_data.id;
      const saved_products_data = await client.query('SELECT product_id, quantity FROM cart_items WHERE cart_id = $1', [cart_id]);
      saved_products = saved_products_data.rows;
      for (let i = 0; i < saved_products.length; i++){
        const product_title_data = await client.query('SELECT title FROM products WHERE id = ($1)', [saved_products[i].product_id]);
        const product_name = product_title_data.rows[0].title;
        saved_products[i].product_id = product_name;
      }
    } else {
      saved_products = 'No hay nada en el caro';
    }


    return({
      saved_products,
      transactions
    });

    }catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}






exports.changePassword = async (userId, nuevaPassword) => {

    try{

        if (!userId || !nuevaPassword) {
          throw { code: 'MISSING_DATA', message: 'Datos incompletos' };
        }
        const user_id_data = await client.query('SELECT id FROM users WHERE id = ($1)', [userId]);
        const user_id = user_id_data.rows[0].id;        

        const hashedPassword = await bcrypt.hash(nuevaPassword, 10);
        
        await client.query("UPDATE users SET password = $1 WHERE id = $2", [hashedPassword, user_id]);

        return {mensaje: "Contraseña actualizada"};


    }catch(e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}



exports.changeUsername = async (userId, newUserName) => {
    try{

        if (!userId || !newUserName) {
            return { error: "Datos incompletos" };
        }

        await client.query("UPDATE users SET alias = ($1) WHERE id = ($2)", [newUserName, userId]);

        return{ mensaje: 'hemos terminado con cambiar el nombre' };


    } catch (e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}


exports.sellingsPanel = async (userId) => {

  try{

  const transaction_data = await client.query('SELECT transaction_date, buyer_id, product_id, precio FROM transactions WHERE seller_id = ($1)', [userId]);
  const evaluacion = transaction_data.rows[0];
  let transactions = [];
  
  if(evaluacion){
    transactions = transaction_data.rows;
    for (let i = 0; i < transactions.length; i++){
      const product_name_data = await client.query('SELECT title FROM products WHERE id = ($1)', [transactions[i].product_id]);
      const product_name = product_name_data.rows[0].title;
      transactions[i].product_id = product_name;      
      const seller_name_data = await client.query('SELECT alias FROM users WHERE id = ($1)', [transactions[i].buyer_id]);
      const seller_name = seller_name_data.rows[0].alias;
      transactions[i].buyer_id = seller_name;
    }
  } else {
    transactions = 'No hay ninguna venta';
  }

    return {transactions};
  

  } catch (e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}






