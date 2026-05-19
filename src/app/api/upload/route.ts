import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCloudinary } from "@/lib/cloudinary";
import { apiSuccess, apiError } from "@/lib/api-response";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return apiError("Unauthorized", 401);
    }

    const cloudinary = getCloudinary();
    if (!cloudinary) {
      return apiError(
        "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET env vars.",
        500
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return apiError("No file provided", 400);
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return apiError("Invalid file type. Allowed: JPG, PNG, WebP, GIF", 400);
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return apiError("File too large. Maximum size: 5MB", 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");
    const dataUri = `data:${file.type};base64,${base64}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "wedding-invitations",
      transformation: [
        { width: 1200, height: 800, crop: "limit", quality: "auto" },
      ],
    });

    return apiSuccess({ url: result.secure_url, publicId: result.public_id });
  } catch (error: any) {
    return apiError(error?.message || "Failed to upload file");
  }
}
