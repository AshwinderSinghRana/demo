import mongoose from "mongoose";

const book=new mongoose.Schema({
    name:{type:String,default:""},
    email:{type:String,default:""},
    phone:{type:Number,default:0},
    person:{type:String,default:""},
    date:{type:String,default:""},
    time:{type:String,default:""},
},
{timestamps:true})

const bookSchema=new mongoose.model("book",book)

export default bookSchema