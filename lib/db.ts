import mongoose from "mongoose";

const connectionString=process.env.connectionString as string

export const connectDB=async()=>{
    try{
        const res=await mongoose.connect(connectionString)
        console.log("Mongodb connected successfully");
        
    }catch(err){
        console.log("connection failed",err);
        
    }
}