"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {  updateJobDescriptionAction } from "@/utils/actions";
import { tailorResumeAction } from "@/utils/actions";

type Props = {
  jobId: string;
  initialJobDescription: string;
};

export default function TailorResumeForm({
  jobId,
  initialJobDescription,
}: Props) {
  const [jobDescription, setJobDescription] = useState(
    initialJobDescription
  );
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleSave = () => {
  startTransition(async () => {
    const result = await updateJobDescriptionAction(
      jobId,
      jobDescription
    );

    if (result) {
      toast.success("Job description saved");
    } else {
      toast.error("Failed to save job description");
    }
  });
};
const handleGenerate = async () => {
  try {
    setIsGenerating(true);

    const response = await tailorResumeAction(
      jobDescription
    );

    setResult(response ?? "");
  } catch {
    toast.error("Failed to generate resume");
  } finally {
    setIsGenerating(false);
  }
};
const handleCopy = async () => {
  await navigator.clipboard.writeText(result);
  toast.success("Resume copied to clipboard");
};
const handleDownload = () => {
  const blob = new Blob([result], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "tailored-resume.txt";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);

  toast.success("Resume downloaded");
};

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Job Description
        </label>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          className="min-h-[250px] w-full rounded-lg border p-3"
        />
      </div>
      <div className="flex gap-3 mt-4">
      <button
  onClick={handleSave}
  disabled={!jobDescription.trim() || isPending}
  className="
    rounded-2xl
    border border-slate-700
    bg-slate-900
    px-3 py-2.5
    font-medium
    text-white
    transition-all duration-300
    hover:bg-slate-800
    disabled:opacity-50
  "
>
  {isPending ? "Saving..." : "Save Job Description"}
</button>
     <button
  onClick={handleGenerate}
  disabled={!jobDescription.trim() || isGenerating}
  className="
    rounded-2xl
    bg-gradient-to-r
    from-violet-600
    via-purple-600
    to-blue-600
    px-3 py-2.5
    font-semibold
    text-white
    shadow-md shadow-purple-500/20
    transition-all duration-300
    hover:scale-105
    hover:shadow-lg hover:shadow-purple-500/40
    disabled:opacity-50
    disabled:hover:scale-100
  "
>
  {isGenerating ? "Generating..." : "✨ Generate Tailored Resume"}
</button>
</div>
 {result && (
  <div className="space-y-4">
    <div className="rounded-lg border p-4 whitespace-pre-wrap max-h-[500px] overflow-y-auto">
      {result}
    </div>

    <div className="flex gap-3">
      <button
        onClick={handleCopy}
        className="rounded-md border px-4 py-2"
      >
        Copy Resume
      </button>

      <button
        onClick={handleDownload}
        className="rounded-md border px-4 py-2"
      >
        Download Resume
      </button>
    </div>
  </div>
)}
    </div>
  );
}