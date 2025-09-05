const validator = require('validator');


exports.sanitizeRegister = (req, res, next) => {
    let { alias, password } = req.body;

    
    if (!alias) return res.status(400).json({ error: 'Nombre de usuario vacío' });
    if (!password) return res.status(400).json({ error: 'Contraseña vacía' });

    // 🔹 Sanitización
    alias = validator.trim(alias);
    alias = validator.escape(alias);
    alias = validator.whitelist(alias, 'a-z0-9');

    password = validator.trim(password);
    password = validator.escape(password);


    req.body.alias = alias;
    req.body.password = password;

    next();
}



exports.validateRegister = (req, res, next) => {
    const { alias, password } = req.body;

    // 🔹 Validación alias
    if (!validator.isAlphanumeric(alias) || !validator.isLength(alias, { min: 3, max: 20 })) {
        return res.status(400).json({
            error: 'Nombre de usuario inválido. Debe tener entre 3 y 20 caracteres alfanuméricos.'
        });
    }

    // 🔹 Validación password
    if (!validator.isStrongPassword(password, { 
        minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1 
    })) {
        return res.status(400).json({
            error: 'Contraseña débil. Debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos.'
        });
    }

    next(); // todo correcto → pasa al controller
};