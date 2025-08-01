import orderModel from "../model/orderSchema.js"




export const orderCreatee=async(req,res)=>{
    try {
        const productt=Array.isArray(req.body.products)?req.body.products:null

        let result=""
        const randomName="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
         let length=10
        for(let i=0;i<length;i++){
            
            const randomNumber=Math.floor(Math.random()*randomName.length)

            result+=randomName[randomNumber]
        }


        console.log(req.body,"reeewww")
        const orderr=await orderModel.create({...req.body,userId:req.user._id,orderId:result,
            products:productt.map((e)=>({productId:e}))
        })
        return res.json({
            success:"true",
            status:200,
            message:"Order placed Successfully",
            body:orderr
        })
    } catch (error) {
        console.log(error)
    }
}


export const orderFindForUser=async(req,res)=>{
    try {

        const findForUser=await orderModel.find({userId:req.user._id}).populate("products.productId")
            
         return res.json({
            success:"true",
            status:200,
            message:"All Orders are Here",
            body:findForUser
        })
    } catch (error) {
        console.log(error)
    }
    
}

export const orderFindForAdmin=async(req,res)=>{
    try {

        const findForUser=await orderModel.find().populate("products.productId")
            
         return res.json({
            success:"true",
            status:200,
            message:"All Orders are Here",
            body:findForUser
        })
    } catch (error) {
        console.log(error)
    }
}


export const orderView=async(req,res)=>{
    try {
       const orderFindView=await orderModel.findById({_id:req.params.idd}) 
       return res.json({
            success:"true",
            status:200,
            message:"Here is the order info",
            body:orderFindView
        })
    } catch (error) {
        console.log(error)
    }
}


export const orderDelete=async(req,res)=>{
    try {
       const orderFindView=await orderModel.deleteOne({_id:req.params.dele}) 
       return res.json({
            success:"true",
            status:200,
            message:"Here is the order info",
            body:orderFindView
        })
    } catch (error) {
        console.log(error)
    }
}

