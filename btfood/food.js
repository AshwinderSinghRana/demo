import express from 'express'
import { cont } from './connection/connect.js'
import fileUpload from 'express-fileupload'
import rout from './routes/route.js'
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors'
import proRou from './routes/productRoute.js';
import ord from './routes/orderRoute.js';
import book from './routes/bookRoute.js';

const app=express()
cont()
const port=4303

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
app.use('/Image',express.static(path.join(__dirname,'Public/Image')));
app.use(fileUpload())
app.use(cors())
app.use(express.json())
app.use("/rout",rout)
app.use("/",proRou)
app.use("/ord",ord)
app.use("/book",book)
app.listen(port,()=>{
    console.log(`Server is connected ${port}`)
})
