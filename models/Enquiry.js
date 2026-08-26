import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      match: /^\+(?:1|44|61|91|971)\d{10}$/,
    },

    destination: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    destinationCategory: {
      type: String,
      required: true,
      enum: ["India", "International"],
    },

    numberOfPeople: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    hotelCategory: {
      type: String,
      required: true,
      enum: ["Standard", "Deluxe", "Luxury"],
    },

    numberOfChildren: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    travelDate: {
      type: Date,
      required: true,
      validate: {
        validator: (value) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return value >= today;
        },
        message: "Travel date cannot be in the past.",
      },
    },

    message: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model("Enquiry", enquirySchema);

export default Enquiry;