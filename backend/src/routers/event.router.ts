import express from "express"
import { authMiddleware } from "../middleware/auth.middleware.ts"
import {  deleteEvents, getEventList, NewEventController, searchEvents, updateEvents } from "../controllers/event.controller.ts"


const router =express.Router()

router.use(authMiddleware)

router.post("/",NewEventController)
router.get("/",getEventList)
router.get("/search",searchEvents)
router.put("/:id",updateEvents)
router.delete("/:id",deleteEvents)

export default router