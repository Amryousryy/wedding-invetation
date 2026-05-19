/**
 * Seed Script — Wedding Invitation Builder
 *
 * Creates demo invitations for beta testing and client presentation.
 *
 * Usage:
 *   npm run seed
 *
 * Or with explicit MongoDB URI:
 *   MONGODB_URI="your-uri" node scripts/seed.mjs
 */

import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Try loading .env.local manually
const envPath = path.resolve(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx > 0) {
        const key = trimmed.slice(0, eqIdx).trim();
        const value = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
        if (!process.env[key]) {
          process.env[key] = value;
        }
      }
    }
  }
}

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/wedding-invitations";

// Free placeholder images from picsum.photos (stable, reliable IDs)
const PLACEHOLDER_COVER =
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80";
const PLACEHOLDER_GALLERY = [
  "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
  "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
];

const invitationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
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
    views: { type: Number, default: 0 },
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

const Invitation =
  mongoose.models.Invitation ||
  mongoose.model("Invitation", invitationSchema);

const demos = [
  {
    slug: "ahmed-and-fatima",
    status: "published",
    occasionType: "wedding",
    groomName: "Ahmed",
    brideName: "Fatima",
    title: "Together with our families",
    message:
      "With hearts full of joy, we invite you to celebrate the beginning of our forever. Your presence on this special day would mean the world to us.",
    eventDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    eventTime: "7:00 PM",
    venueName: "The Grand Palace Hotel",
    venueAddress: "42 Nile Corniche, Cairo, Egypt",
    mapUrl: "https://maps.app.goo.gl/nVq8YwZHN6xuL3TR9",
    whatsappNumber: "+201234567890",
    coverImage: PLACEHOLDER_COVER,
    galleryImages: PLACEHOLDER_GALLERY,
    theme: {
      template: "luxury-arabic",
      primaryColor: "#c9a96e",
      secondaryColor: "#8b7355",
      fontFamily: "serif",
    },
    settings: {
      showCountdown: true,
      showGallery: true,
      showRSVP: true,
      showMusic: false,
      showMap: true,
    },
  },
  {
    slug: "omar-and-nour",
    status: "published",
    occasionType: "engagement",
    groomName: "Omar",
    brideName: "Nour",
    title: "We Said Yes!",
    message:
      "Our journey together begins, and we would love for you to be part of this beautiful chapter. Join us as we celebrate our engagement.",
    eventDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    eventTime: "6:00 PM",
    venueName: "Sofitel Winter Palace",
    venueAddress: "Corniche El Nil, Luxor, Egypt",
    mapUrl: "https://maps.app.goo.gl/3LvVGZYqJxhDwRBc9",
    whatsappNumber: "+201098765432",
    coverImage: PLACEHOLDER_GALLERY[2],
    galleryImages: [
      PLACEHOLDER_GALLERY[1],
      PLACEHOLDER_GALLERY[3],
      PLACEHOLDER_GALLERY[4],
    ],
    theme: {
      template: "floral-romantic",
      primaryColor: "#d4899b",
      secondaryColor: "#c08497",
      fontFamily: "Noto Naskh Arabic",
    },
    settings: {
      showCountdown: true,
      showGallery: true,
      showRSVP: true,
      showMusic: false,
      showMap: true,
    },
  },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected.\n");

  for (const demo of demos) {
    const existing = await Invitation.findOne({ slug: demo.slug });
    if (existing) {
      console.log(`  ⏭  "${demo.slug}" already exists. Skipping.`);
      continue;
    }

    await Invitation.create(demo);
    console.log(`  ✅ "${demo.slug}" created (${demo.groomName} & ${demo.brideName})`);
  }

  console.log("\nDemo invitations ready:");
  console.log("   /invite/ahmed-and-fatima  — Wedding (Luxury Arabic)");
  console.log("   /invite/omar-and-nour     — Engagement (Floral Romantic)");
  console.log("");

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
