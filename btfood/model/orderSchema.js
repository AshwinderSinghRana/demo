import mongoose from 'mongoose'

const moodel=new mongoose.Schema({
    name:{type:String,default:""},
    email:{type:String,default:""},
    address:{type:String,default:""},
    phone:{type:Number,default:0},
    quantity:{type:Number,default:0},
    totalAmount:{type:Number,default:0},
    orderId:{type:String,default:""},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"model",default:null},
    products:[{productId:{type:mongoose.Schema.Types.ObjectId,ref:"product",default:null}}],
    status:{type:Number,enum:[0,1],default:0}///admin 1 user 0,
  
},
{timestamps:true})

const orderModel=new mongoose.model("orders",moodel)

export default orderModel