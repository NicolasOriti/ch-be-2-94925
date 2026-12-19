import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    status: {
      type: String,
      enum: ["confirmed", "pendig", "cancelled"],
      required: true,
      default: "confirmed",
    },
    quantity: {
        type: Number,
        required: true,
        default: 1,
        min: 1,
        validate: Number.isInteger,
    },
    reservationCode: {
        type: String,
        required:true,
        unique: true
    },
    cancellatedAt: {
        type: Date,
        default: null
    },
  },
  { timestamps: true },
);

export const Ticket = mongoose.model("Ticket", ticketSchema)
