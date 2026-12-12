import express from "express"
import { getMeController, loginController, logoutController, registerController } from "../controllers/auth.controller.ts"
import { authMiddleware } from "../middleware/auth.middleware.ts"

const router =express.Router()




router.get("/getme", authMiddleware, getMeController)
router.post("/logout", logoutController)
router.post("/register",registerController)
router.post("/login",loginController)


export default router