


export const imageUpload=async(files,folder)=>{
    try {
        // console.log(files,"filesss")
        // console.log(folder,"foldeerr")
        const extName=files.name.split(".")[1]
        // console.log(extName,"extNamee")
        const randomName=Math.random().toString(36).substring(2,36)
        // console.log(randomName,"randomnamem")
        const fullName=`${randomName}.${extName}`
        // console.log(fullName,"fullname")
        files.mv(`Public/Image/${folder}/${fullName}`)
        return fullName
    } catch (error) {
        console.log(error)
    }
}