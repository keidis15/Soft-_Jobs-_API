// Configuración de conexión a PostgreSQL.

require('dotenv').config()
const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5433),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

// Log básico de errores de conexión (por ejemplo credenciales incorrectas)
pool.on('error', (err) => {
  console.error('[DB] Unexpected error on idle client', err)
})

module.exports = { pool }