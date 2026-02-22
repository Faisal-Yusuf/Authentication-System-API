import mongoose from 'mongoose'

const Schema = mongoose.Schema
const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        optional: true,
        trim: true
    },

    username: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minLength: 5,
        maxLength: 15
    },

    email: {
        type: String,
        unique: true,
        required: true, 
        lowercase: true
    },

    password: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        minLength: 5
    },

    roles: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    }

}, 
    {
        timestamp: true
    }
)

export default mongoose.model("User", userSchema)