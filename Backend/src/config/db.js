import mongoose from "mongoose"
const connectDB = async()=>{
    try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGODB connection successfully");
}
catch (error){
    console.log("MongoDb connection failed",error);
    throw error;
}
}
export default connectDB;
