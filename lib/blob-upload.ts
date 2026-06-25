"use server";

import { put } from "@vercel/blob";

export async function uploadResumeToBlob(file: File) {
  const blob = await put(
    `resumes/${Date.now()}-${file.name}`,
    file,
    {
      access: "public",
    }
  );

  return blob.url;
}