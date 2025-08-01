import bookSchema from "../model/bookTable.js"



export const tableCreate=async(req,res)=>{
    try {

        const findUserIdAndDate=await bookSchema.findOne({useId:req.user._id,date:req.body.date})
        if(findUserIdAndDate){
            return res.json({
                  success:false,
            status:404,
            message:"Sorry,you can book a table only once in a day",
            body:{}
            })
        }
         else{
        const table=await bookSchema.create({...req.body,userId:req.user._id})
        return res.json({
            success:true,
            status:200,
            message:"Your table has been booked",
            body:table
        })}
    } catch (error) {
        console.log(error)
    }
}

export const allTable=async()=>{
    try {
        const tablee=await bookSchema.find()
        return res.json({
            success:true,
            status:200,
            message:"",
            body:tablee
        })
    } catch (error) {
        console.log(error)
    }
}
