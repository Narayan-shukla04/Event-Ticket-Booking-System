import express from "express";
import cookieParser from "cookie-parser"
import authRouter from "../routers/auth.router.ts"
import globalErrorHandler from "../middleware/globleErrorHandler.ts";
import eventRouter from "../routers/event.router.ts"
import bookingRouter from "../routers/booking.router.ts"
import cors from "cors";
import morgan from "morgan";
const app = express();

app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))
app.use(cors({
    origin:["http://localhost:5173", "https://event-ticket-booking-system-rho-sandy.vercel.app"],
    credentials:true
}))
app.use("/api/auth",authRouter)
app.use("/api/events",eventRouter)
app.use("/api/bookings",bookingRouter)




app.use(globalErrorHandler)


export default app

