import mongoose from "mongoose";

const loginschema = new mongoose.Schema({
    name:{type:String},
    email:{type:String},
    number:{type:Number},
    password:{type:String}
},{timestamps:true})

const modlelogin = mongoose.model("loginstu",loginschema)

export default modlelogin