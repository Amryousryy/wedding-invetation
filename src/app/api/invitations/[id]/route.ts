import { getServerSession } from "next-auth";
import mongoose from "mongoose";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Invitation from "@/models/Invitation";
import { invitationUpdateSchema, getZodErrors } from "@/lib/validations";
import { apiSuccess, apiError, apiValidationError } from "@/lib/api-response";

export async function GET(
  _request: Request,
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

    await connectDB();
    const invitation = await Invitation.findById(id).lean();

    if (!invitation) {
      return apiError("Invitation not found", 404);
    }

    return apiSuccess(invitation);
  } catch (error) {
    return apiError("Failed to fetch invitation");
  }
}

export async function PUT(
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
    const parsed = invitationUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return apiValidationError(getZodErrors(parsed.error));
    }

    await connectDB();

    const invitation = await Invitation.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    }).lean();

    if (!invitation) {
      return apiError("Invitation not found", 404);
    }

    return apiSuccess(invitation);
  } catch (error: any) {
    if (error?.code === 11000) {
      return apiError("An invitation with this slug already exists", 409);
    }
    return apiError("Failed to update invitation");
  }
}

export async function DELETE(
  _request: Request,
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

    await connectDB();
    const invitation = await Invitation.findByIdAndDelete(id);

    if (!invitation) {
      return apiError("Invitation not found", 404);
    }

    return apiSuccess({ deleted: true });
  } catch (error) {
    return apiError("Failed to delete invitation");
  }
}
