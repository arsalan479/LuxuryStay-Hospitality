import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
    checkIn: { type: Date, default:Date.now, required: true },
    checkOut: { type: Date, required: true },
    status: {
      type: String,
      enum: ["reserved", "checked-in", "checked-out", "cancelled"],
      default: "reserved",
    },
    services: [{ type: String }], // extra services requested
  },
  { timestamps: true }
);

const reservationroom = mongoose.model("Reservation", reservationSchema);
export default reservationroom; 