import { body } from 'express-validator'

// =========================
// REGISTERATION VALIDATION
// =========================

export const registerValidation = [
    body('firstName')
        .notEmpty().withMessage('FirstName field is important'),

    body('lastName')
        .notEmpty().withMessage('LastName field is important'),
    
    body('username')
        .notEmpty().withMessage('Username field is important')
        .isLength({ min: 5, max: 15}).withMessage('Username must be atleast 5 characters'),
        
    body('email')
        .notEmpty().withMessage('Email field should not be empty'),

    body('password')
        .notEmpty().withMessage('Password field is important')
        .isLength({ min: 5, max: 20 }).withMessage("Password must be between 5 - 20 characters")
]

// =================
// LOGIN VALIDATION
// =================

export const loginValidation = [
    body('email')
        .notEmpty().withMessage('Email field is Empty'),

    body('password')
        .notEmpty().withMessage('Password field is Empty')
]