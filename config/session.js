import session from "express-session"
import { RedisStore } from 'connect-redis'
import redisClient from "./redis.js"

const store = new RedisStore({
    client: redisClient,
    prefix: "sess:"
})

export default session({
    store,
    secret: process.env.SESSION_SECRET || 'keyboard',
    resave: false,
    saveUninitialized: true,
    cookies: {
        secure: true,
        httpOnly: true,
        rolling: true,
        maxAge: 1000 * 60 * 60
    }
})