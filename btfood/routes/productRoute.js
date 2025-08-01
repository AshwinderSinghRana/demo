import express from 'express'
import { allProduct, cartAllDelete, cartCreate, cartDelete, cartUpdatee, dashCount, findCart, productCreate, productDelete, productUpdate, proFindById } from '../controller/product.Control.js'
import { middleWare } from '../JWT/middleWare.js'

const proRou=express.Router()

proRou.post("/productCreate",productCreate)
proRou.get("/allProduct",allProduct)
proRou.get("/proFindById/:data",middleWare,proFindById)
proRou.put("/productUpdate/:data",middleWare,productUpdate)
proRou.delete("/productDelete/:data",middleWare,productDelete)
proRou.get("/dashCount",dashCount)



////////////////////////////////////////CART///////////////////////////////////////////////////////////

proRou.post("/cartCreate",middleWare,cartCreate)
proRou.get("/findCart",middleWare,findCart)
proRou.put("/cartUpdatee/:data",middleWare,cartUpdatee)
proRou.delete("/cartDelete/:data",middleWare,cartDelete)
proRou.delete("/cartAllDelete",middleWare,cartAllDelete)


export default proRou 

