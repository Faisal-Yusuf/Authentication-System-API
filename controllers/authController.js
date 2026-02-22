import { registerService, loginService } from '../services/authServices.js'
import asyncHandler from 'express-async-handler'
import { validationResult } from 'express-validator'

// ====================
// REGISTERATION
// ====================

export const register = asyncHandler(async(req, res) => {
    const errors = validationResult(req)
    
    if(!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
    }

    // Call service to create user
    const user = await registerService(req.body)


    // Create session Object
    req.session.user = {
        id: user._id,
        role: user.role
    }

    res.status(201).json({
        success: true,
        message: "User Registered Successfully!",
        user: {
            id: user._id,
            firstname: user.firstName,
            lastname: user.lastName,
            email: user.email,
            role: user.role
        }
    })
})



// =====================
// LOGIN 
// =====================

export const loginUser = asyncHandler(async(req, res) => {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
    }


    const { email, password } = req.body
    
    // Call services to get user and validate password
    const user = await loginService({ email, password })

    req.session.user = {
        id: user._id,
        role: user.role
    }

    res.status(200).json({
        success: true,
        message: 'Logged in Successfully',
        user: {
            id: user._id,
            email: user.email,
            password: user.password,
        }
    })
})


// ===========
// LOG OUT
// ===========

export const logout = asyncHandler(async(req, res) => {
    req.session.destroy(err => {
        if(err) {
            const err = new Error('Failed to Logout')
            err.status = 500
            throw err
        }
    })

    // Destroy Session Cookie
    res.clearCookie('connect.sid')

    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    })
})