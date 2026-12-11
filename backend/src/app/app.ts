import express from "express";
import cookieParser from "cookie-parser"
import authRouter from "../routers/auth.router.ts"
import globalErrorHandler from "../middleware/globleErrorHandler.ts";
import eventRouter from "../routers/event.router.ts"
const app = express();

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.use("/api/events",eventRouter)




app.use(globalErrorHandler)


export default app

