import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import RSVP from "@/models/RSVP";
import Invitation from "@/models/Invitation";
import { rsvpSchema, getZodErrors } from "@/lib/validations";
import { apiSuccess, apiError, apiValidationError } from "@/lib/api-response";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = rsvpSchema.safeParse(body);

    if (!parsed.success) {
      return apiValidationError(getZodErrors(parsed.error));
    }

    const data = parsed.data;

    await connectDB();

    // Validate invitation exists and is published
    if (!mongoose.Types.ObjectId.isValid(data.invitationId)) {
      return apiError("Invalid invitation ID", 400);
    }

    const invitation = await Invitation.findById(data.invitationId);
    if (!invitation) {
      return apiError("Invitation not found", 404);
    }

    if (invitation.status !== "published") {
      return apiError("This invitation is not currently accepting RSVPs", 403);
    }

    const rsvp = await RSVP.create({
      invitationId: data.invitationId,
      guestName: data.guestName,
      phone: data.phone || "",
      attendanceStatus: data.attendanceStatus,
      guestsCount: data.guestsCount,
      message: data.message || "",
    });

    return apiSuccess(rsvp, 201);
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return apiValidationError(getZodErrors(error));
    }
    return apiError("Failed to submit RSVP");
  }
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return apiError("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);
    const invitationId = searchParams.get("invitationId");

    if (!invitationId) {
      return apiError("invitationId is required", 400);
    }

    if (!mongoose.Types.ObjectId.isValid(invitationId)) {
      return apiError("Invalid invitation ID", 400);
    }

    await connectDB();
    const rsvps = await RSVP.find({ invitationId })
      .sort({ createdAt: -1 })
      .lean();

    const totalAttending = rsvps
      .filter((r) => r.attendanceStatus === "attending")
      .reduce((sum, r) => sum + r.guestsCount, 0);

    return apiSuccess({
      responses: rsvps,
      stats: {
        total: rsvps.length,
        attending: rsvps.filter((r) => r.attendanceStatus === "attending").length,
        notAttending: rsvps.filter((r) => r.attendanceStatus === "not_attending").length,
        maybe: rsvps.filter((r) => r.attendanceStatus === "maybe").length,
        totalAttending,
      },
    });
  } catch (error) {
    return apiError("Failed to fetch RSVPs");
  }
}
