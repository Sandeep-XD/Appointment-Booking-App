import { Router } from "express";


import appointmentRouter from "./appointment.routes.js";
import authRouter from "./auth.routes.js";
import serviceRouter from "./service.routes.js";
import userRouter from "./user.routes.js";

const router = Router();

router.get('/', (req, res) => {
    res.send('Hello World! wallla');
})


router.use('/auth',authRouter)
router.use('/services',serviceRouter)
router.use('/appointments',appointmentRouter)
router.use('/users',userRouter)





export default router;