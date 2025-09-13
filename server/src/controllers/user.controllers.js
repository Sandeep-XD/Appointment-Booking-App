import {asyncHandler} from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find();
  res
    .status(200)
    .json({ success: true, message: "Users fetched successfully", users });
});

export const getUserProfile = asyncHandler(async (req, res, next) => {
  const id = req.params?.id;
  const user = await User.findById(id);
  if (!user) {
    res.status(400).json({ success: false, message: "User not found" });
  }
  res
    .status(200)
    .json({ success: true, message: "User profile fetched successfully", user });
});
