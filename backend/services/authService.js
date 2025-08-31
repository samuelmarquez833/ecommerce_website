const bcrypt = require('bcrypt');
const saltRounds = 10;
const client = require('../database');


exports.registerUser = async (alias, password) => {

    const rowAlias = await client.query('SELECT * FROM users WHERE alias = ($1)', [alias]);

    if (rowAlias.rowCount > 0){
        const error = new Error('Usuario ya existe');
        error.code = 'USER_EXISTS';
        throw error;
        // como aqui estas sen un servicion no puedes enviar cosas al cliente desde aqui por eso se ponen detalles del error, se crea un codigo. no puedes poner un return res.status().json()...
    } 

    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(password, salt);    


    try{
        await client.query('INSERT INTO users(alias, password) VALUES($1, $2)', [alias, hash]);
        const row = await client.query('SELECT * FROM users WHERE alias = ($1)', [alias]);
        
        const id = row.rows[0]?.id;
        return {userId: id, username: alias };

        

    }catch (e){
        e.code = 'DB_ERROR';
        throw e; 
    }
}



exports.login = async (alias, password) => {
    try{
        const row = await client.query('SELECT * FROM users WHERE alias = ($1)', [alias]);
        if (row.rowCount === 0){
            const error = new Error('The user does not exists');
            error.code = 'USER_NOT_EXISTS';
            throw error;
        }

        const hash = row.rows[0]?.password;
        const id = row.rows[0]?.id;
        
        const match = await bcrypt.compare(password, hash);
        if (!match){
            const error = new Error('The pasword or the username are wrong');
            error.code = 'WRONG_CREDENTIALS';
            throw error;
        }

        return {userId: id, username: alias };
    
    } catch (e){
        if (!e.code) e.code = 'DB_ERROR'; // Solo si no hay un código asignado
        throw e; 
    }
}


exports.findById = async (id) => {
  const row = await client.query('SELECT * FROM users WHERE id = $1', [id]);
  return row.rows[0] || null;
};







