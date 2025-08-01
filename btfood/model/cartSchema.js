import mongoose, { mongo } from 'mongoose'


const cartt=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"model",default:null},
    productId:{type:mongoose.Schema.Types.ObjectId,ref:"product",default:null},
    status:{type:Number,default:0},
    quantity:{type:Number,default:0}
},
{timestamps:true})

const cartModel=new mongoose.model("cartModel",cartt)

export default cartModel



