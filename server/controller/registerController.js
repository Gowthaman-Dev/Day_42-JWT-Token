import modlelogin from "../modle/loginModle.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const addregister =  async (req,res)=>{
    try {

       const {name,email,number,password} = req.body

       const cheackemail = await modlelogin.findOne({email})

       if(cheackemail){
        return res.status(400).json({msg:"This Email already Exist"})
       }

       const hashpass = await bcrypt.hash(password,10)

       const added = await modlelogin.create({
        name,email,number,password:hashpass
       })
       res.status(200).json({msg:'Successfully Registed',added})

    } catch (error) {
        console.log(`Something Error`,error);
        res.status(400).json({msg:"Sariya Illada mapla"})
    }
}


export const login = async (req,res) =>{
    try {
        const {email,password} = req.body
        const cheackemails = await modlelogin.findOne({email})
        if(!cheackemails){
            return res.status(400).json({msg:"Invaild Email"})
        }
        const comhas = await bcrypt.compare(password,cheackemails.password)
        if(!comhas){
            return res.status(400).json({msg:"password doesn't match"})
        }

        const cretoken = jwt.sign(
            {id:cheackemails._id,name:cheackemails.name},
            process.env.JWT_SECRET_KEY,
            {expiresIn:'1h'}
        )
        
        res.status(200).json({msg:"successfully Login",token:cretoken})


    } catch (error) {
        console.log(`Something Error`,error);
        res.status(400).json({msg:"Sariya Illada mapla"})
    }
}

