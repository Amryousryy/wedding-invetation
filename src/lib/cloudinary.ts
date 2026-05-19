import { v2 as cloudinary } from "cloudinary";
import { requireEnv } from "./env";

export function configureCloudinary() {
  cloudinary.config({
    cloud_name: requireEnv("CLOUDINARY_CLOUD_NAME"),
    api_key: requireEnv("CLOUDINARY_API_KEY"),
    api_secret: requireEnv("CLOUDINARY_API_SECRET"),
  });
}

export function getCloudinary() {
  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    return null;
  }
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  return cloudinary;
}

export default cloudinary;

export async function uploadImage(
  file: string,
  folder: string = "wedding-invitations"
): Promise<string> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    transformation: [
      { width: 1200, height: 800, crop: "limit", quality: "auto" },
    ],
  });
  return result.secure_url;
}

export async function deleteImage(url: string): Promise<void> {
  const segments = url.split("/");
  const filename = segments.pop()?.split(".")[0];
  const folder = segments[segments.length - 2];
  if (filename && folder) {
    await cloudinary.uploader.destroy(`${folder}/${filename}`);
  }
}
