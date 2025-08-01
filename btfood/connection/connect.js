import mongoose from "mongoose";

export const cont=async()=>{
    try {
        await mongoose.connect("mongodb+srv://food:food@cluster0.wiiht5s.mongodb.net/food00")
        console.log("Database is connected")
    } catch (error) {
        console.log(error)
    }
}