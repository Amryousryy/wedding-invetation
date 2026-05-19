import mongoose, { type Model} from "mongoose";
import type { RSVP as RSVPType } from "@/types/invitation";

const rsvpSchema = new mongoose.Schema(
  {
    invitationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Invitation",
      required: true,
      index: true,
    },
    guestName: { type: String, required: true },
    phone: { type: String, default: "" },
    attendanceStatus: {
      type: String,
      enum: ["attending", "not_attending", "maybe"],
      required: true,
    },
    guestsCount: { type: Number, default: 1, min: 1 },
    message: { type: String, default: "" },
  },
  { timestamps: true }
);

const RSVP: Model<RSVPType & mongoose.Document> =
  mongoose.models.RSVP || mongoose.model("RSVP", rsvpSchema);

export default RSVP;
