import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const invitationSchema = z.object({
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with dashes"),
  status: z.enum(["draft", "published"]).default("draft"),
  occasionType: z.enum(["wedding", "engagement", "katb-ketab"]),
  groomName: z.string().min(1, "Groom name is required"),
  brideName: z.string().min(1, "Bride name is required"),
  title: z.string().optional().default(""),
  message: z.string().optional().default(""),
  eventDate: z.string().optional(),
  eventTime: z.string().optional().default(""),
  venueName: z.string().optional().default(""),
  venueAddress: z.string().optional().default(""),
  mapUrl: z.string().optional().default(""),
  coverImage: z.string().optional().default(""),
  galleryImages: z.array(z.string()).optional().default([]),
  musicUrl: z.string().optional().default(""),
  whatsappNumber: z.string().optional().default(""),
  theme: z.object({
    template: z.enum(["luxury-arabic", "modern-minimal", "floral-romantic"]),
    primaryColor: z.string().default("#c9a96e"),
    secondaryColor: z.string().default("#8b7355"),
    fontFamily: z.string().default("serif"),
  }),
  settings: z.object({
    showCountdown: z.boolean().default(true),
    showGallery: z.boolean().default(true),
    showRSVP: z.boolean().default(true),
    showMusic: z.boolean().default(false),
    showMap: z.boolean().default(true),
  }),
});

export const invitationUpdateSchema = invitationSchema.partial();

export const rsvpSchema = z.object({
  invitationId: z.string().min(1, "Invitation ID is required"),
  guestName: z.string().min(1, "Guest name is required"),
  phone: z.string().optional().default(""),
  attendanceStatus: z.enum(["attending", "not_attending", "maybe"]),
  guestsCount: z.number().min(1, "At least 1 guest").default(1),
  message: z.string().optional().default(""),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type InvitationFormData = z.infer<typeof invitationSchema>;
export type RSVPFormData = z.infer<typeof rsvpSchema>;

export function getZodErrors(error: unknown) {
  if (error instanceof z.ZodError) {
    return error.issues.map((issue) => ({
      message: issue.message,
      path: "path" in issue ? (issue.path as (string | number)[]).join(".") : "",
    }));
  }
  return [{ message: "Validation failed" }];
}
