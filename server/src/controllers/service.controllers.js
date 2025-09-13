import {asyncHandler} from "../utils/asyncHandler.js";
import { Service } from "../models/service.model.js";

export const createService = asyncHandler(async (req, res, next) => {
  const {
    title,
    description,
    price,
    duration,
    location,
    category,
    subcategory,
    image,
    status,
    from,
    to,
    provider
  } = await req.body;

  if (
    !title ||
    !description ||
    !price ||
    !duration ||
    !location ||
    !category ||
    !subcategory ||
    !image ||
    !status ||
    !from ||
    !to ||
    !provider
  ) {
    res.status(400).json({ success: false, message: "All fields are required" });
  }

  const availability = {
    from,
    to,
  };

  const service = await Service.insertOne({
    title,
    description,
    price,
    duration,
    location,
    category,
    subcategory,
    image,
    status,
    availability,
    provider
  });
  if (!service) {
    res.status(400).json({ success: false, message: "Service not created" });
  }

  res.status(200).json({
    success: true,
    message: "Service created successfully",
    service,
  });
});

export const getServices = asyncHandler(async (req, res, next) => {
  const services = await Service.find();
  res.status(200).json({
    success: true,
    message: "Services fetched successfully",
    services,
  });
})

export const getService = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const service = await Service.findById(id);
  if (!service) {
    res.status(400).json({ success: false, message: "Service not found" });
  }
  res.status(200).json({
    success: true,
    message: "Service fetched successfully",
    service,
  });
})