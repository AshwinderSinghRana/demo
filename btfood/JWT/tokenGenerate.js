import jwt from "jsonwebtoken"


export const tokken=async(idd)=>{
    try {
        const secretKey="1234"
        const genn=jwt.sign({_id:idd},secretKey)
        const gennVerify=jwt.verify(genn,secretKey)
       return {genn,gennVerify}
    } catch (error) {
        console.log(error)
    }
}