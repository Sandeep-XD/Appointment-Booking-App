import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import {register , login, logout } from "../controllers/auth.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const authRouter = Router();

// authRouter.route('/login').post(login)
authRouter.route('/register').post(
    upload.single('avatar'),
    register
    )

authRouter.route('/login').post(login)

authRouter.route('/logout').delete(verifyJWT,logout)



export default authRouter