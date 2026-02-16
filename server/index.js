require('dotenv').config()
const express = require('express')
const cors = require('cors')

const { logger } = require('./middlewares/logger.middleware')
const { errorHandler } = require('./middlewares/errorHandler.middleware')

const authRoutes = require('./routes/auth.routes')
const usersRoutes = require('./routes/users.routes')

const app = express()

// Validación mínima de variables de entorno críticas
if (!process.env.JWT_SECRET) {
  console.warn('[WARN] JWT_SECRET no está definido. Copia .env.example a .env y configura la llave.')
}

// Middlewares globales
app.use(cors()) // permite que el cliente React (Vite) consuma la API
app.use(express.json())
app.use(logger)

app.post('/usuarios', (req, res) => {
    res.status(201).json({ message: "Si ves esto, el problema está en el archivo de rutas" });
});

// Rutas
app.use(authRoutes)
app.use(usersRoutes)

// Healthcheck simple
app.get('/', (_req, res) => res.json({ message: 'Soft Jobs API OK' }))

// 404
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada.' }))

// Error handler (debe ir al final)
app.use(errorHandler)

const PORT = Number(process.env.PORT || 3000)


app.listen(PORT, () => {
  console.log(`✅ Soft Jobs API escuchando en http://localhost:${PORT}`)})