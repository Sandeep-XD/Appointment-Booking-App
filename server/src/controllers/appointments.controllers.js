import {asyncHandler} from "../utils/asyncHandler.js";
import { Appointment } from "../models/appointment.model.js";
import { User } from "../models/user.model.js";
import { Service } from "../models/service.model.js";
import mongoose from "mongoose";

export const createAppointment = asyncHandler(async (req, res, next) => {

  //request body
  const {
    user_id,
    service_id,
    price,
    date,
    time,
    status,
    note,
    mode
  } = await req.body;

  //create payment object
  const payment = {
    mode,
    status: "pending"
  }

  //create appointment
  const appointment = await Appointment.create({
    user_id,
    service_id,
    price,
    date,
    time,
    status,
    note,
    payment,
  });

  // check if appointment is created
  if (!appointment) {
    res.status(400).json({ success: false, message: "Appointment not created" });
  }
  //update user and service
  const updateUser = await User.updateOne(
    { _id: user_id },
    { $push: { appointments: appointment._id } }
  );
  const updateService = await Service.updateOne(
    { _id: service_id },
    { $push: { appointments: appointment._id } }
  );
  //check if user and service are updated
  if (!updateUser || !updateService) {
    res.status(400).json({ success: false, message: "Appointment not created" });
  }
  //send response
  res.status(200).json({
    success: true,
    message: "Appointment created successfully",
    appointment,
  });

});

export const getAppointments = asyncHandler(async (req, res, next) => {
  const appointments = await Appointment.find();
  res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    appointments,
  });
});

export const getAppointment = asyncHandler(async (req, res, next) => {
  const id = req.query.id;
  const appointment = await Appointment.findOne({ _id: id });

  res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    appointment,
  });
});
export const getUserAppointments = asyncHandler(async (req, res, next) => {
  const user_id = req.query.user_id;
  const Appointments = await Appointment.find({ user_id: user_id });
  console.log(Appointments);

  res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    Appointments,
  });
});
export const getServiceAppointments = asyncHandler(async (req, res, next) => {
  const service_id = req.query.service_id;
  const appointments = await Appointment.find({ service_id: service_id });

  res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    appointments,
  });
});

export const updateAppointment = asyncHandler(async (req, res, next) => {
  const {
    user_id,
    service_id,
    appointment_date,
    appointment_time,
    appointment_status,
    appointment_note,
    payment_status,
  } = await req.body;
  const appointment = await Appointment.create({
    user_id,
    service_id,
    appointment_date,
    appointment_time,
    appointment_status,
    appointment_note,
    payment_status,
  });
  res.status(200).json({
    success: true,
    message: "Appointment updated successfully",
    appointment,
  });
});
