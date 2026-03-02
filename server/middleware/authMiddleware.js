import jwt from "jsonwebtoken"

export const verifyToken = async(req,res,next)=>{
    try {
        const header = req.headers.authorization
        if(!header){
            return res.status(400).json({msg:"No Token Provided"})
        }
        const token  = header.split(" ")[1]
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(404).json({msg:"Invaild Token"})
    }
}