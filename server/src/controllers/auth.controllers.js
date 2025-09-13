import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";


const generateAccessRefreshToken = async (user_id)=>{
  const user = await User.findById({_id: user_id});
  const accessToken = await user.generateAccessToken();
  const refreshToken = await user.generateRefreshToken();
  user.refreshToken = refreshToken;
  user.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
}

export const register = asyncHandler(async (req, res, next) => {
  const { username, full_name, email, password, phone_no, gender, role } =
    await req.body;
  if (
    [username, full_name, email, password, phone_no, gender, role].some(
      (field) => field?.trim() === ""
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({
    $or: [{ username: username }, { email: email }],
  });

  if (existedUser) {
    throw new ApiError(400, "User already exists");
  }

  //   const avatarLocalPath = await req.file?.avatar[0].path;
  const avatarLocalPath = await req?.file?.path;
  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar is required");
  }

  const avatar = await uploadOnCloudinary(avatarLocalPath);
  // console.log(avatar);
  if (!avatar) {
    throw new ApiError(400, "Avatar upload failed");
  }

  const newUser = await User.create({
    username,
    full_name,
    email,
    password,
    phone_no,
    gender,
    avatar: avatar.url,
    role,
  });

  const user = await User.findById(newUser._id).select(
    "-password -refreshToken"
  );

  return res
    .status(201)
    .json(new ApiResponse(200, "User created successfully", user));
});

export const login = asyncHandler(async (req, res, next) => {
  const {
    email,
    password,
  } = await req.body;
  console.log("email and pass is :",email, password);
  if (!email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(400, "User not found");
  }

  const isPasswordValid = await user.isPasswordMatched(password);

  if (!isPasswordValid) {
    throw new ApiError(400, "Password is incorrect");
  }

  const { accessToken, refreshToken } = await generateAccessRefreshToken(user._id);

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly : true,
    secure : true,
  };
  
  return res.status(200)
  .cookie("accessToken", accessToken, options)
  .cookie("refreshToken", refreshToken, options)
  .json(new ApiResponse(200, "Login successful", {
    user: loggedInUser,
    accessToken,
    refreshToken
  }));
});

export const logout = asyncHandler(async (req, res, next) => {
  await User.findByIdAndUpdate(req.user._id, {
    refreshToken: undefined,
  })
  const options = {
    httpOnly : true,
    secure : true,
  };
  return res.status(200)
  .clearCookie("accessToken", options)
  .clearCookie("refreshToken", options)
  .json(new ApiResponse(200, "Logout successful"));
});

export const refreshAccessToken = asyncHandler(async (req, res, next) => {
  const refreshToken = req.cookies?.refreshToken|| req.body.refreshToken;
  if(!refreshToken){
    throw new ApiError(401, "Unauthorized request");
  }

  try {
    const decodedToken = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id);
    if (!user) {
      throw new ApiError(401, "Invalid refresh token");
    }
  
    if (user.refreshToken !== refreshToken) {
      throw new ApiError(401, "Invalid refresh token");
    }
  
    const options = {
      httpOnly : true,
      secure : true,
    };
  
    const { accessToken, newRefreshToken } = await generateAccessRefreshToken(user._id);
  
    return res.status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", newRefreshToken, options)
    .json(new ApiResponse(200, "Access token refreshed successfully", {
      accessToken,
      newRefreshToken
    }));
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid refresh token");
    
  }
});