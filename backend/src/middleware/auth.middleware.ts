import { Response, Request, NextFunction } from "express";
import AppError from "../utils/appError.ts";
import jwt from "jsonwebtoken";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  
     
    const token = req.cookies?.accessToken;


    if (!token) throw new AppError("unauthorized", 401);

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) throw new AppError("JWT_secret is missing", 400);
    const payload = jwt.verify(token, jwtSecret);

  if (typeof payload === "string" || typeof payload.id !== "string") {
  return next(new AppError("Invalid access token", 401));
}

    res.locals.userId = payload.id;
   
    
    next();
  
};
