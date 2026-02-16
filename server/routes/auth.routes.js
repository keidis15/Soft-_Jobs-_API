const { Router } = require('express')
const { login } = require('../controllers/auth.controller')
const { validateLoginCredentials } = require('../middlewares/validateCredentials')

const router = Router()

// POST /login
router.post('/login', validateLoginCredentials, login)

module.exports = router