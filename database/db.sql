/*
-- User table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    alias TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    reputation INTEGER NOT NULL DEFAULT 0,
    balance NUMERIC(10,2) NOT NULL DEFAULT 0.00
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price NUMERIC(10,2) NOT NULL,
    -- como tal esta es la columna en la que se guada el dueño del producto
    user_id INTEGER NOT NULL,
    -- pero gracias a esta linea se evalua que el usuario exista en la tabla de usuarios
    FOREIGN KEY (user_id) REFERENCES users(id)
);


-- transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    transaction_date TIMESTAMP DEFAULT NOW(),
    buyer_id INTEGER NOT NULL,
    seller_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,    
    
    --al precio lo vamos a llenar cuando se complete la trnsacicion solo copiamos y pegamos de la otra tabla
    precio NUMERIC(10,2) NOT NULL,

    -- se pueden tener mas de una llave foranea sin problema
    FOREIGN KEY (buyer_id) REFERENCES users(id),
    FOREIGN KEY (seller_id) REFERENCES users(id),   
    FOREIGN KEY (product_id) REFERENCES products(id)    
);  
*/