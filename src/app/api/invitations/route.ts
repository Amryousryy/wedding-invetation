import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Invitation from "@/models/Invitation";
import { invitationSchema, getZodErrors } from "@/lib/validations";
import { apiSuccess, apiError, apiValidationError } from "@/lib/api-response";
import { generateSlug } from "@/lib/utils";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return apiError("Unauthorized", 401);
    }

    await connectDB();
    const invitations = await Invitation.find()
      .sort({ createdAt: -1 })
      .lean();

    return apiSuccess(invitations);
  } catch (error) {
    return apiError("Failed to fetch invitations");
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return apiError("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = invitationSchema.safeParse(body);

    if (!parsed.success) {
      return apiValidationError(getZodErrors(parsed.error));
    }

    let data = parsed.data;

    // Auto-generate slug if not provided or empty
    if (!data.slug || data.slug === "slug") {
      data.slug = generateSlug(data.groomName, data.brideName);
    }

    await connectDB();

    // Check for duplicate slug and append number if needed
    const existing = await Invitation.findOne({ slug: data.slug });
    if (existing) {
      const count = await Invitation.countDocuments({
        slug: { $regex: new RegExp(`^${data.slug}(-\\d+)?$`) },
      });
      data.slug = `${data.slug}-${count + 1}`;
    }

    const invitation = await Invitation.create(data);
    return apiSuccess(invitation, 201);
  } catch (error: any) {
    if (error?.code === 11000) {
      return apiError("An invitation with this slug already exists", 409);
    }
    return apiError("Failed to create invitation");
  }
}
