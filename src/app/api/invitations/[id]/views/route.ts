import { connectDB } from "@/lib/db";
import Invitation from "@/models/Invitation";
import { apiSuccess, apiError } from "@/lib/api-response";

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await connectDB();
    const result = await Invitation.findByIdAndUpdate(
      id,
      { $inc: { views: 1 } },
      { new: true, select: "views" }
    ).lean();

    if (!result) {
      return apiError("Invitation not found", 404);
    }

    return apiSuccess({ views: result.views });
  } catch {
    return apiError("Failed to increment view count");
  }
}
