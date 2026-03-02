import mongoose from "mongoose";

const connetdp = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGOOSE_URL)
        console.log(`Succesfully mongoose dp is connected ${conn.connection.host}`);
        
    } catch (error) {
        console.log(error,'error da mapla');
    }
}

export default connetdp