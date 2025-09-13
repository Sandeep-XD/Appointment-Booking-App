import { Router } from "express";
import {createService, getService, getServices} from "../controllers/service.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const serviceRouter = Router();

serviceRouter.route('/').post(verifyJWT,createService)
serviceRouter.route('/').get(verifyJWT,getServices)
serviceRouter.route('/:id').get(verifyJWT,getService)


export default serviceRouter