import express from "express"
import { authMiddleware } from "../middleware/auth.middleware.ts"
import {  AddEventSeats, bookTicket, deleteEvents, getEventById, getEventList, NewEventController, searchEvents, updateEvents } from "../controllers/event.controller.ts"


const router =express.Router()

router.use(authMiddleware)

router.post("/",NewEventController)
router.get("/",getEventList)
router.get("/search",searchEvents)
router.put("/:id",updateEvents)
router.delete("/:id",deleteEvents)
router.get("/:id",getEventById)

// booking routes


router.post("/:id/book",bookTicket)
router.post("/:id/add-seats",AddEventSeats)


export default router