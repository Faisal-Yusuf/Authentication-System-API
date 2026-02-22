import { createClient } from 'redis'

const redisClient = createClient({
    socket:{
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT)
    },
    username: "default",
    password: process.env.REDIS_PASSWORD
})

// console.log("HOST:", process.env.REDIS_HOST)
// console.log("PORT:", process.env.REDIS_PORT)
// console.log("PASSWORD:", process.env.REDIS_PASSWORD)

redisClient.on('connect', () => { console.log('Redis connected✅') })
redisClient.on('error', (err) => { console.error('Redis Error❌', err) })

await redisClient.connect()

export default redisClient