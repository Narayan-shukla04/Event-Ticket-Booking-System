import app from "./app/app.ts"
import dotenv from "dotenv"
import {connectDB} from "./config/db.ts"
dotenv.config()

const port =process.env.PORT

connectDB()

app.listen(port,()=>{
    console.log(`backend is running on ${port}`);
    
})