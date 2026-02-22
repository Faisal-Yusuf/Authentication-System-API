import bcrypt from 'bcrypt'
import User from '../models/userModel.js'

// =======================
// USER REGISTERATION
// =======================
export const registerService = async ({ firstName, lastName, username, email, password }) => {
    const existingUser = await User.findOne({ email })
    if(existingUser) {
        const err = new Error("User already Exist")
        err.status = 400
        throw err
    } 

    const hashPassword = await bcrypt.hash(password, 12)
    const user = await User.create({
        firstName,
        lastName,
        username,
        email,
        password: hashPassword
    })

    return user
}

// ======================
// USER LOGIN
// ======================

export const loginService = async({ email, password }) => {
    const user = await User.findOne({ email })

    if(!user) {
        const err = new Error("Email or password does not exist")
        err.status = 401
        throw err
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) {
        const err = new Error("Email or password does not exist")
        err.status = 401
        throw err
    }

    return user
}
 