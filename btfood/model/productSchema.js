import mongoose from 'mongoose'

const product=new mongoose.Schema({
    title:{type:String,default:""},
    description:{type:String,default:""},
    quantity:{type:Number,default:0},
    price:{type:Number,default:0},
    image:{type:String,default:""}

},{timestamps:true})

const proModel=new mongoose.model("product",product)

export default proModel

