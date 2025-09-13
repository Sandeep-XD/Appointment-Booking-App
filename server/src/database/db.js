import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
console.log(process.env.MONGO_URL);
const connectDB = async () => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`);
        console.log('Connected to MongoDB :: ',connection.connection.host);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

export default connectDB;