import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    // required: true
  },
  service_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    // required: true
  },
  feedback: {
    message: {
      type: String,
      // required: true
    },
    rating: {
      type: Number,
      // required: true
    },
  },
});

export const Feedback = mongoose.model("Feedback", feedbackSchema);
