import { RequestHandler } from "express";
import AppError from "../utils/appError.ts";
import userModel from "../model/user.model.ts";
import { randomBytes } from "node:crypto";
import eventModel from "../model/event.model.ts";
import bookingModel from "../model/booking.model.ts";

const randomCodes = () => {
  return randomBytes(8).toString("hex");
};

export const NewEventController: RequestHandler = async (req, res) => {
  const { eventname, venue, seats, category, date, price } = req.body;
  if (!eventname || !venue! || !seats || !category || !date || !price)
    throw new AppError("all fields are required", 400);
  const userId = res.locals.userId;

  const user = await userModel.findById(userId);

  if (!user) throw new AppError("user not found", 404);
  if (user.role !== "admin") throw new AppError("unauthorized", 401);

  const eventcode = randomCodes();

  const eventCreated = await eventModel.create({
    eventcode,
    eventname,
    venue,
    seats,
    category,
    date,
    price,
  });

  res.status(201).json({
    success: true,
    message: "event created successfully",
    data: eventCreated,
  });
};

export const getEventList: RequestHandler = async (req, res) => {
  try {
    const currentDate = Date.now();

    const eventFiltring = await eventModel
      .find({ date: { $gt: currentDate } })
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      message: "list fetched successfully",
      data: eventFiltring,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

export const searchEvents: RequestHandler = async (req, res) => {
  try {
    const { name, venue, category, from, to, minPrice, maxPrice } = req.query;
    const query = eventModel.find();

    if (typeof name === "string") query.where("eventname").equals(name);
    if (typeof venue === "string") query.where("venue").equals(venue);
    if (typeof category === "string") query.where("category").equals(category);

    if (typeof from === "string" || typeof to === "string") {
      const range: { $gte?: Date; $lte?: Date } = {};

      if (typeof from === "string") range.$gte = new Date(from);
      if (typeof to === "string") range.$lte = new Date(to);

      query.where({ startsAt: range });
    }

    if (typeof minPrice === "string")
      query.where("ticketPrice").gte(Number(minPrice));
    if (typeof maxPrice === "string")
      query.where("ticketPrice").lte(Number(maxPrice));

    const events = await query.sort({ startsAt: 1 });
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

export const updateEvents: RequestHandler = async (req, res) => {
  const { eventname, venue, seats, category, date, price } = req.body;

  const userId = res.locals.userId;

  const user = await userModel.findById(userId);

  if (!user) throw new AppError("user not found", 404);
  if (user.role !== "admin") throw new AppError("unauthorized", 401);

  const eventDetails = await eventModel.findById(req.params.id);
  if (!eventDetails) throw new AppError("event not found", 404);

 const obj: {
   eventname?: string;
    venue?: string;
    seats?: number;
    category?: string;
    date?: Date;
    price?: string;
  } = {};

  if (typeof eventname === "string") obj.eventname = eventname;
  if (typeof venue === "string") obj.venue = venue;
  if (typeof seats === "number") obj.seats = seats;
  if (category !== undefined) obj.category = category;
  if (typeof date === "string") {
    const newDate = new Date(date);

    if (Number.isNaN(newDate.getTime()))
      throw new AppError("Enter a valid date", 400);

    obj.date = newDate;
  }
  if (typeof price === "string" || (typeof price === "number" && Number.isFinite(price))) {
    obj.price = String(price);
  }



  if (Object.keys(obj).length===0) throw new AppError("atlest one update are required",400)

  const data = await eventModel.findByIdAndUpdate(req.params.id,{$set:obj},{
    new:true, runValidators:true
  });

  res.status(200).json({
    success: true,
    message: "update successfully",
    data,
  });
};

export const deleteEvents: RequestHandler = async (req, res) => {
  const userId = res.locals.userId;

  const user = await userModel.findById(userId);

  if (!user) throw new AppError("user not found", 404);
  if (user.role !== "admin") throw new AppError("unauthorized", 401);

  const deleteEvent = await eventModel.findOneAndDelete({ _id: req.params.id });

  if (!deleteEvent) throw new AppError("event not found", 404);

  await bookingModel.deleteMany({ eventId: deleteEvent._id });



  res.status(200).json({
    success:true,
    message :"event deleted successfully"
  })
};
