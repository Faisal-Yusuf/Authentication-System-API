import express from 'express'
const router = express.Router()
import { register, loginUser, logout } from '../controllers/authController.js'
import { registerValidation, loginValidation } from '../validators/authValidator.js'

router.post('/signup', registerValidation, register)
router.post('/login', loginValidation, loginUser)
router.get('/logout', logout)

export default router