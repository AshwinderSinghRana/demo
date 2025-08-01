import jwt from 'jsonwebtoken'
import schemaa from '../model/schema.js'

export const middleWare=async(req,res,next)=>{
    try {
        
        const secretKey="1234"
        const getToken=await req.headers.authorization
    //    console.log(getToken,"gettokeeen")
    const splitToken=getToken.split(" ")[1]
    // console.log(splitToken,"splitTokeen")
   const tokenVerify=jwt.verify(splitToken,secretKey)
//    console.log(tokenVerify,"iugug")
const userr=await schemaa.findById({_id:tokenVerify._id})
// console.log(userr,"usseerrr")

if(userr.token!==splitToken){
    return res.json({
        success:false,
        status:404,
        message:"Please login Again",
        body:{}
    })
}else{
    req.user=userr
    next()
}

    } catch (error) {
        console.log(error)
       return res.json({
        success:false,
        status:404,
        message:error,
        body:{}
    })
    }
}