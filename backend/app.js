const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config();  
const session = require('express-session');
const bcrypt = require('bcrypt');
const passport = require("passport");
const bodyParser = require('body-parser');

const cookieParser = require("cookie-parser");

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const cartRoutes = require('./routes/cartRoutes');
const userRoutes = require('./routes/userRoutes');

require("./passport")(passport);

const app = express();
app.use(cookieParser());


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || 'claveSecreta',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // si estás en desarrollo, true solo con HTTPS
}));


app.use(passport.initialize());
app.use(passport.session());


// Rutas
app.use('/auth', authRoutes);
app.use('/product', productRoutes);
app.use('/purchase', transactionRoutes);
app.use('/cart', cartRoutes);
app.use('/user', userRoutes);


// Estático
app.use(express.static(path.join(__dirname, '/../front-end')));
app.use(express.static(path.join(__dirname, '/public')));



module.exports = app; // exportamos la app para tests y server











