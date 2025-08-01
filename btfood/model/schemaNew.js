import mongoose, { mongo } from "mongoose";


const newSchema=new mongoose.Schema({
        name:{type:String,default:""},
        userId:{type:mongoose.Schema.Types.ObjectId,ref:"modell",default:null}

},{timestamps:true})

const newModel=new mongoose.model("new",newSchema)

export default newModel

