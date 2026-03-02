import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connetdp from './config/dp.js'
import routes from './route/loginRoute.js'

dotenv.config()
connetdp()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/loginform",routes)

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`Server Connected Successfully http://localhost:${PORT}`);
    
})