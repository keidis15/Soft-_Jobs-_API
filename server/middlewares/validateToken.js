const { verifyToken } = require('../utils/jwt')

const validateToken = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization') || ''
    const [scheme, token] = authHeader.split(' ')

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Token no provisto o formato inválido.' })
    }

    // Verifica la firma y expiración
    const decoded = verifyToken(token)

    // Dejamos el payload disponible en req.user para el controller
    req.user = decoded

    next()
  } catch (error) {
    // jwt.verify lanza error si token inválido/expirado
    return res.status(401).json({ message: 'Token inválido o expirado.' })
  }
}

module.exports = { validateToken }