import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB is connected");
    }catch(e){
        console.error("DB connection failed ", e.message);
    }
}

export default connectDB;
