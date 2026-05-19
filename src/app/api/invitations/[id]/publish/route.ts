import { getServerSession } from "next-auth";
import mongoose from "mongoose";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Invitation from "@/models/Invitation";
import { apiSuccess, apiError } from "@/lib/api-response";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const session = await getServerSession(authOptions);
    if (!session) {
      return apiError("Unauthorized", 401);
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid invitation ID", 400);
    }

    const body = await request.json();
    const { status } = body;

    if (!["draft", "published"].includes(status)) {
      return apiError("Invalid status. Must be 'draft' or 'published'", 400);
    }

    await connectDB();
    const invitation = await Invitation.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!invitation) {
      return apiError("Invitation not found", 404);
    }

    return apiSuccess(invitation);
  } catch (error) {
    return apiError("Failed to update invitation status");
  }
}
