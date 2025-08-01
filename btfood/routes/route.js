import express from 'express'
import { datapop, deleteId, findAll, findByIdd, logIn, poppulate, signUp, updateId } from '../controller/control.js'
import { middleWare } from '../JWT/middleWare.js'

const rout=express.Router()


rout.post("/signUp",signUp)
rout.post("/logIn",logIn)
rout.get("/findAll",middleWare,findAll)
rout.get("/findByIdd/:data",middleWare,findByIdd)
rout.put("/updateId/:data",middleWare,updateId)
rout.delete("/deleteId/:data",middleWare,deleteId)
rout.post("/poppulate",middleWare,poppulate)
rout.get("/datapop",middleWare,datapop)


export default rout