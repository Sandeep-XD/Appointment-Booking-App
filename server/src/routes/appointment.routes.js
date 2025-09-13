import Router from "express";
import {createAppointment, getAppointment, getAppointments, getServiceAppointments, getUserAppointments, updateAppointment} from "../controllers/appointments.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const appointmentRouter = Router()

appointmentRouter.route('/').post(verifyJWT,createAppointment)

appointmentRouter.route('/').get(verifyJWT,getAppointments)
// appointmentRouter.route('/update').get(updateAppointment)
// appointmentRouter.route('/user').get(getUserAppointments)
// appointmentRouter.route('/service').get(getServiceAppointments)



export default appointmentRouter;