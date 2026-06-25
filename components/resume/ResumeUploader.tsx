"use client";

import { useState } from "react";
import { createResumeAction } from "@/utils/actions";
import { uploadResumeToBlob } from "@/lib/blob-upload";
import { useRouter } from "next/navigation";

export default function ResumeUploader() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const router = useRouter();

  return (
    <div className="container mx-auto max-w-4xl p-6">


      <div className="mt-6 rounded-lg border p-6">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setSelectedFile(file);
            }
          }}
        />

        {selectedFile ? (
          <div className="mt-4">
            <p className="font-medium">Selected Resume:</p>
            <p>{selectedFile.name}</p>
            <p className="text-sm text-muted-foreground">
              {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
          </div>
        ) : (
          <p className="mt-4">No resume uploaded yet.</p>
        )}
      </div>
      <button
  className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
  disabled={!selectedFile}
  onClick={async () => {
  if (!selectedFile) return;

  const fileUrl = await uploadResumeToBlob(selectedFile);

  const result = await createResumeAction(
    selectedFile.name,
    fileUrl
  );

  router.refresh();
}}
>
  Save Resume
</button>
    </div>

  );
}