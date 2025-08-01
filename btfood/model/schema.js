import mongoose, { Types } from "mongoose";

const modell = new mongoose.Schema({
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    password: { type: String, default: "" },
    token: { type: String, default: "" },
    loginTime: { type: Number, default: 0 },
    role: { type: Number, default: 0 },//role:0 admin:1
    image:{type:String,default:""}

}, { timestamps: true})

const schemaa=new mongoose.model("model",modell)

export default schemaa

