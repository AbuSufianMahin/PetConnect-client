import { axiosPublic } from "@/lib/api";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UNSIGNED_PRESET;

// Every upload of this app lives under pet-connect-v2, one subfolder per kind of image.
export type UploadFolder = "users";

// Uploads an image to Cloudinary (unsigned preset) and returns its https URL.
// The full URL overrides axiosPublic's server baseURL, so the request goes straight to Cloudinary.
export async function uploadImage(file: File, folder: UploadFolder) {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", uploadPreset ?? "");
  form.append("folder", `pet-connect-v2/${folder}`);

  const { data } = await axiosPublic.post<{ secure_url: string }>(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    form,
  );
  return data.secure_url;
}
