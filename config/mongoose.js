import mongoose from 'mongoose'
const MONGO_URL = process.env.MONGO_URI

const connectDB = async() => {
    try{
        await mongoose.connect(MONGO_URL)
        console.log("Connection to Database is Successful✅")
    }catch(err){
        console.log("Database connection Failed❌: ", err)
        process.exit(1)
    }
}

export default connectDB