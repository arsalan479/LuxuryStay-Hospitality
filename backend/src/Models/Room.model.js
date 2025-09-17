import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, unique: true },
    roomType: {
      type: String,
      enum: ["single", "double", "suite", "deluxe"],
      required: true,
    },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["available", "occupied", "cleaning", "maintenance"],
      default: "available",
    },
    amenities: [String],
  },
  { timestamps: true }
);

const rooms = mongoose.model("Room", roomSchema);
export default rooms;
