const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'blackmarket',
  password: 'discurso79',
  port: 5432,
});

client.connect();

module.exports = client;
