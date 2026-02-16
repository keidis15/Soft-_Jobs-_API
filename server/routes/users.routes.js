const { Router } = require('express')
const { registerUser, getUser } = require('../controllers/users.controller')
const { validateRegisterCredentials } = require('../middlewares/validateCredentials')
const { validateToken } = require('../middlewares/validateToken')

const router = Router()

// POST /usuarios (registro)
router.post('/usuarios', validateRegisterCredentials, registerUser)

// GET /usuarios (perfil, requiere token)
router.get('/usuarios', validateToken, getUser)

module.exports = router