import express from 'express'
import { tableCreate } from '../controller/bookControl.js'
import { middleWare } from '../JWT/middleWare.js'

const book=express.Router()

book.post("/tableCreate",middleWare,tableCreate)


export default book