import { tokken } from "../JWT/tokenGenerate.js"
import schemaa from "../model/schema.js"
import bcrypt from 'bcrypt'
import newModel from "../model/schemaNew.js"
import { imageUpload } from "../ImageUpload.js"

export const signUp = async (req, res) => {
    try {

        const findEmail = await schemaa.findOne({ email: req.body.email })
        if (findEmail) {
            return res.json({
                success: false,
                status: 404,
                message: "Email already Exits",
                body: {}
            })
        }
        else {

            if (req.files.image && req.files.image.name) {
                const image = req.files.image
                if (image) req.body.image = await imageUpload(image, "UserImg")
            }

            const enPass = await bcrypt.hash(req.body.password, 10)
            // console.log(enPass,"enpasss")
            const sign = await schemaa.create({ ...req.body, password: enPass, image: req.body.image })
            const tokenCall = await tokken(sign._id)
            sign.token = tokenCall.genn
            sign.loginTime = tokenCall.gennVerify.iat
            sign.save()
            return res.json({
                success: true,
                status: 200,
                message: "User Created Successfully",
                body: sign
            })
        }
    } catch (error) {
        console.log(error)
    }
}

export const logIn = async (req, res) => {
    try {
        const findEmail = await schemaa.findOne({ email: req.body.email })
        //  console.log(findEmail,"findemaill")
        if (!findEmail) {
            return res.json({
                success: false,
                status: 404,
                message: "Email doesnot found",
                body: {}
            })
        }
        if (findEmail) {
            const cPass = await bcrypt.compare(req.body.password, findEmail.password)
            // console.log(cPass,"cpasss")
            if (cPass === false) {
                return res.json({
                    success: false,
                    status: 404,
                    message: "Password is incorrect",
                    body: {}
                })
            } else {

                const tokenCall = await tokken(findEmail._id)
                findEmail.token = tokenCall.genn
                findEmail.loginTime = tokenCall.gennVerify.iat
                findEmail.save()
                return res.json({
                    success: true,
                    status: 200,
                    message: "Login successful",
                    body: findEmail
                })
            }

        }
    }
    catch (error) {
        console.log(error)
    }


}

export const findAll = async (req, res) => {
    try {
        const dAll = await schemaa.find()
        const picImage=dAll.map((e)=>({
        ...e.toObject(),
        imagee:`http://localhost:4303/Image/UserImg/${e?.image}`
        }))
        return res.json({
            success: true,
            status: 200,
            message: "All users are here",
            body: picImage
        })
    } catch (error) {
        console.log(error)
    }
}

export const findByIdd = async (req, res) => {
    try {
           

        const idd = await schemaa.findById({ _id: req.params.data })
        const imag=`http://localhost:4303/Image/UserImg/${idd.image}`
        return res.json({
            success: true,
            status: 200,
            message: "User Found By Id",
            body: {idd,imag}
        })
    } catch (error) {
        console.log(error)
    }
}

export const updateId = async (req, res) => {
    try {
        const idd = await schemaa.findByIdAndUpdate({ _id: req.params.data }, { ...req.body }, { new: true })
        return res.json({
            success: true,
            status: 200,
            message: "Id Updated",
            body: idd
        })
    } catch (error) {
        console.log(error)
    }
}

export const deleteId = async (req, res) => {
    try {
        const idd = await schemaa.findByIdAndDelete({ _id: req.params.data })
        return res.json({
            success: true,
            status: 200,
            message: "Deleted Successfully",
            body: idd
        })
    } catch (error) {
        console.log(error)
    }
}

export const poppulate = async (req, res) => {
    try {
        const dataPopulate = await newModel.create({ name: req.body.name, userId: req.user._id })
        return res.json({
            success: true,
            status: 200,
            message: "Id populatedd",
            body: dataPopulate
        })
    } catch (error) {
        console.log(error)
    }
}

export const datapop = async (req, res) => {
    try {
        const daata = await newModel.find().populate("userId")
        return res.json({
            success: true,
            status: 200,
            message: "Id populatedd",
            body: daata
        })
    } catch (error) {

        console.log(error)
    }
}