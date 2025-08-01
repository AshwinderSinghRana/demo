import express from 'express'
import { middleWare } from '../JWT/middleWare.js'
import { orderCreatee, orderDelete, orderFindForAdmin, orderFindForUser, orderView } from '../controller/orderControl.js'

const ord=express.Router()

ord.post("/orderCreatee",middleWare,orderCreatee)
ord.get("/orderFindForUser",middleWare,orderFindForUser)
ord.get("/orderFindForAdmin",middleWare,orderFindForAdmin)
ord.get("/orderView/:idd",middleWare,orderView)
ord.delete("/orderDelete/:dele",middleWare,orderDelete)
ord.get("/orderFindForAdmin",middleWare,orderFindForAdmin)

export default ord