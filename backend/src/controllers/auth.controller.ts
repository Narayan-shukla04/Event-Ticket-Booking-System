import type { RequestHandler } from "express";
import AppError from "../utils/appError.ts";
import userModel from "../model/user.model.ts";
import { generateToken } from "../utils/jwt.ts";
import dotenv from "dotenv";
dotenv.config();

export const registerController: RequestHandler = async (req, res) => {
  const { name, email, dob, password, role } = req.body;

  if (!name || !email || !dob || !password)
    throw new AppError("required all fields", 400);

  const user = await userModel.create({
    name,
    email,
    dob,
    password,
    role,
  });
  const id = user._id.toString();
  const accessToken = generateToken(id, "15min");
  const refreshToken = generateToken(id, "7d");

  res.cookie("accessToken", accessToken, {
    maxAge: 30 * 60 * 1000,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.cookie("refreshToken", refreshToken, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(201).json({
    success: true,
    message: "user register successfully",
    user,
  });
};

export const loginController: RequestHandler = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError("both fields are required", 400);

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) throw new AppError("user not found", 404);
  const isPassCorrect = await user.comparePass(password);

  if (!isPassCorrect) throw new AppError("Invalid credentials", 401);
  const id = user._id.toString();
  const accessToken = generateToken(id, "30min");
  const refreshToken = generateToken(id, "7d");

  res.cookie("accessToken", accessToken, {
    maxAge: 30 * 60 * 1000,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.cookie("refreshToken", refreshToken, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(200).json({
    success: true,
    message: "user loggedIn successfully",
    user,
  });
};

export const getMeController: RequestHandler = async (req, res) => {
  const userId = res.locals.userId;
  const user = await userModel.findById(userId);
  if (!user) throw new AppError("User not found", 404);
  res.status(200).json({
    success: true,
    message: "User data retrieved successfully",
    user,
  });
};

export const logoutController: RequestHandler = (_req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
