import mongoose, { type Model, type SchemaDefinition } from "mongoose";
import type { Invitation as InvitationType } from "@/types/invitation";

const invitationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    occasionType: {
      type: String,
      enum: ["wedding", "engagement", "katb-ketab"],
      default: "wedding",
    },
    groomName: { type: String, required: true },
    brideName: { type: String, required: true },
    title: { type: String, default: "" },
    message: { type: String, default: "" },
    eventDate: { type: Date },
    eventTime: { type: String, default: "" },
    venueName: { type: String, default: "" },
    venueAddress: { type: String, default: "" },
    mapUrl: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    galleryImages: { type: [String], default: [] },
    musicUrl: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    theme: {
      template: {
        type: String,
        enum: ["luxury-arabic", "modern-minimal", "floral-romantic"],
        default: "luxury-arabic",
      },
      primaryColor: { type: String, default: "#c9a96e" },
      secondaryColor: { type: String, default: "#8b7355" },
      fontFamily: { type: String, default: "serif" },
    },
    views: { type: Number, default: 0 },
    settings: {
      showCountdown: { type: Boolean, default: true },
      showGallery: { type: Boolean, default: true },
      showRSVP: { type: Boolean, default: true },
      showMusic: { type: Boolean, default: false },
      showMap: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

const Invitation: Model<InvitationType & mongoose.Document> =
  mongoose.models.Invitation ||
  mongoose.model("Invitation", invitationSchema);

export default Invitation;
