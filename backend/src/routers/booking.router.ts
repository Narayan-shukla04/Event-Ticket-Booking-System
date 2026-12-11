import express from "express"
import { authMiddleware } from "../middleware/auth.middleware.ts"
import { cancelBooking, logginUser } from "../controllers/event.controller.ts"

const router =express.Router()

router.use(authMiddleware)


router.get("/me",logginUser)
router.post("/:id/cancel",cancelBooking)


export default router