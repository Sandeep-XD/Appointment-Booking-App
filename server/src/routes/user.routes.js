import { Router } from "express";
import { getUserProfile, getUsers } from "../controllers/user.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route('/').get(verifyJWT,getUsers)
userRouter.route('/:id').get(verifyJWT,getUserProfile)

export default userRouter