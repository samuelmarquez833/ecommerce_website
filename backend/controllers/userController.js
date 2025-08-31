const ConnectionParameters = require('pg/lib/connection-parameters');
const userService  = require('../services/userService');

exports.getPanel = async (req, res) => {


    try{

        const userId = req.session.passport.user;
        const result =  await userService.getPanel(userId);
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


exports.changePassword = async (req, res) => {
    const { nuevaPassword } = req.body;

    try{
        const userId = req.session.passport.user;
        const result = await userService.changePassword(userId, nuevaPassword);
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



exports.changeUsername = async (req, res) => {
    const { newUserName } = req.body;

    try{
        const userId = req.session.passport.user;
        console.log(userId);
        const result = await userService.changeUsername(userId, newUserName);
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



exports.sellingsPanel = async (req, res) => {
    
    try{
        const userId = req.session.passport.user;
        const result = await userService.sellingsPanel(userId);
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



/*


// controllers/userController.js
const userService = require('../services/userService');

// Ya no necesitas 'userAlias' en los parámetros, lo obtienes de la sesión
exports.getPanel = async (req, res) => {
    try {
        // Obtenemos el ID de usuario desde la sesión, que es la fuente confiable
        const userId = req.session.userId;
        const result = await userService.getPanelByUserId(userId);
        res.status(200).json(result);
    } catch(err) {
        console.log(err);
        return res.status(500).json({ error: 'Error en el servidor.' });
    }
}

// Para cambiar la contraseña
exports.changePassword = async (req, res) => {
    const { nuevaPassword } = req.body;
    try {
        const userId = req.session.userId;
        const result = await userService.changePassword(userId, nuevaPassword);
        res.status(200).json(result);
    } catch(err) {
        console.log(err);
        return res.status(500).json({ error: 'Error en el servidor.' });
    }
}

// Para cambiar el alias
exports.changeUsername = async (req, res) => {
    const { newUserName } = req.body;
    try {
        const userId = req.session.userId;
        const result = await userService.changeUsername(userId, newUserName);
        // Opcional: actualiza el nombre de usuario en la sesión
        req.session.username = newUserName; 
        res.status(200).json(result);
    } catch(err) {
        console.log(err);
        return res.status(500).json({ error: 'Error en el servidor.' });
    }
}

exports.sellingsPanel = async (req, res) => {
    try {
        const userId = req.session.userId;
        const result = await userService.sellingsPanel(userId);
        res.status(200).json(result);
    } catch(err) {
        console.log(err);
        return res.status(500).json({ error: 'Error en el servidor.' });
    }
}


*/