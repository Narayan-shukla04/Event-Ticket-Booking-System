import jwt, { SignOptions } from "jsonwebtoken";
import AppError from "./appError.ts";
import dotenv from "dotenv"
dotenv.config()


const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new AppError("JWT_SECRET is missing", 500);

type tokenExpirey=NonNullable<SignOptions["expiresIn"]>

export const generateToken = (id: string, expireTime: tokenExpirey): string => {
  return jwt.sign({ id }, jwtSecret, { expiresIn: expireTime });
};
