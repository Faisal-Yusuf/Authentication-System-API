import 'dotenv/config'
import express from "express"
import sessionMiddleware from "./config/session.js"
import connectDB from './config/mongoose.js'
import authRoute from './routes/authRoute.js'
import { errorHandler } from './Middleware/errorMiddleware.js'

const app = express()
const PORT = process.env.PORT

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

// Express Session middleware
app.use(sessionMiddleware)

// Mongoose connection
connectDB()

// ROUTES
app.use('/', authRoute)

// ERROR HANDLER MIDDLEWARE
app.use(errorHandler)

process.on('uncaughtException', (err) => {
    console.error("UNHANDLED REJECTION ", err)
    process.exit(1)
})

app.listen(PORT, () => {
    console.log(`Server running at Port ${PORT}✅`)
})

process.on("unhandledRejection", (err) => {
    console.error("")
})