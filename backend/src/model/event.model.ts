import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    eventcode: {
      type: String,
      required: true,
    },
    eventname: {
      type: String,
      required: true,
      trim: true,
    },
    venue: {
      type: String,
      required: true,
      trim: true,
    },
    seats: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: [
        "corporate",
        "social",
        "cultural",
        "educational",
        "sports",
        "charity",
        "other",
        "concert",
        "conference",
        "sports",
        "theatre"
      ],
      default: "other",
    },
    date: {
      type: Date,
      required: true,
    },
    price: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const eventModel = mongoose.model("events", eventSchema);

export default eventModel;
