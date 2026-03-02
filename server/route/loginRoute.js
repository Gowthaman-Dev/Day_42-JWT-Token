import express from 'express'
import { addregister, login } from '../controller/registerController.js'
import { verifyToken } from '../middleware/authMiddleware.js'

const routes = express.Router()

routes.post('/registeradd',addregister)
routes.post("/login",login)

routes.get("/dashboard",verifyToken,(req,res)=>{
    res.status(201).json({msg:"WelCome to DashBoard",userdetails:req.user})
})

export default routes