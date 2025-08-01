import { imageUpload } from "../ImageUpload.js"
import cartModel from "../model/cartSchema.js"
import orderModel from "../model/orderSchema.js"
import proModel from "../model/productSchema.js"
import schemaa from "../model/schema.js"



export const productCreate = async (req, res) => {
    try {

        if (req.files.image && req.files.image.name) {
            const image = req.files.image
            if (image) req.body.image = await imageUpload(image, "ProductImg")
        }
        const create = await proModel.create({ ...req.body, image: req.body.image })

        return res.json({
            success: true,
            status: 200,
            message: "Product Added to Menu Successfully",
            body: create
        })
    } catch (error) {
        console.log(error)
    }
}

export const allProduct = async (req, res) => {
    try {
        const alll = await proModel.find()
        const picImage = alll.map((e) => ({
            ...e.toObject(),
            picc: `http://localhost:4303/Image/ProductImg/${e?.image}`
        }))
        return res.json({
            success: true,
            status: 200,
            message: "All Products Are Here",
            body: picImage
        })
    } catch (error) {
        console.log(error)
    }
}

export const proFindById = async (req, res) => {
    try {
        const productId = await proModel.findById({ _id: req.params.data })
        const iimage=`http://localhost:4303/Image/ProductImg/${productId?.image}`
        return res.json({
            success: true,
            status: 200,
            message: "Product Findf By Id",
            body: {iimage,productId}

        })
    } catch (error) {
        console.log(error)
    }
}

export const productUpdate = async (req, res) => {
    try {
       
        if (req.files.image && req.files.image.name) {
            const image = req.files.image
            if (image) req.body.image = await imageUpload(image, "ProductImg")
        }
        const updatee = await proModel.findByIdAndUpdate({ _id: req.params.data }, { ...req.body, image: req.body.image }, { new: true })
        return res.json({
            success: true,
            status: 200,
            message: "Updated Successfully",
            body: updatee
        })
    } catch (error) {
        console.log(error)
    }
}

export const productDelete = async (req, res) => {
    try {
        const deletee = await proModel.findByIdAndDelete({ _id: req.params.data })
        return res.json({
            success: true,
            status: 200,
            message: "Deleted Successfully",
            body: {}
        })
    } catch (error) {
        console.log(error)
    }
}



//////////////////////////////////////////////////////CART///////////////////////////////////////////////////


export const cartCreate = async (req, res) => {
    try {
        const createe = await cartModel.create({ productId: req.body.productId, userId: req.user._id, quantity: 1 })
        return res.json({
            success: true,
            status: 200,
            message: "Cart Created Successfully",
            body: createe
        })
    } catch (error) {
        console.log(error)
    }
}

export const findCart = async (req, res) => {
    try {
        const findd = await cartModel.find({userId:req.user._id}).populate("productId").populate("userId")
        
        const picImage=findd.map((e)=>({
     
            ...e.toObject(),
            picc:`http://localhost:4303/Image/ProductImg/${e?.productId?.image}`
        }))
        return res.json({
            success: true,
            status: 200,
            message: "All Cart Product Here",
            body:picImage
        })
    } catch (error) {
        console.log(error)
    }
}

export const cartUpdatee = async (req, res) => {
    try {
        const updatee = await cartModel.findByIdAndUpdate({ _id: req.params.data }, { ...req.body}, { new: true })
        return res.json({
            success: true,
            status: 200,
            message: "Cart Updated ",
            body: updatee
        })
    } catch (error) { 
        console.log(error)
    }
}


export const cartDelete = async (req, res) => {
    try {
        const deletee = await cartModel.findByIdAndDelete({ _id: req.params.data })
        return res.json({
            success: true,
            status: 200,
            message: "Deleted ",
            body: deletee
        })
    } catch (error) {
        console.log(error)
    }
}


export const cartAllDelete = async (req, res) => {
    try {
        const deletee = await cartModel.deleteMany({ userId:req.user._id })
        return res.json({
            success: true,
            status: 200,
            message: "Deleted All Items",
            body: deletee
        })
    } catch (error) {
        console.log(error)
    }
}
export const dashCount=async(req,res)=>{
    try {
        const users=await schemaa.find().countDocuments()
        const products=await proModel.find().countDocuments()
        const orders=await orderModel.find().countDocuments()
        return res.json({
            body:{users,products,orders}
        })
    } catch (error) {
        console.log(error)
    }

}
