import { getResumeAction } from "@/utils/actions";
import ResumeUploader from "@/components/resume/ResumeUploader";


export default async function ResumeVaultPage() {
  const resume = await getResumeAction();

  return (
    <div className="container mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold">Resume Vault</h1>

      <p className="mt-2 text-muted-foreground">
        Upload and manage your master resume.
      </p>

      {resume && (
        <div className="mt-6 rounded-lg border p-4">
          <h2 className="font-semibold">Current Resume</h2>

          <p className="mt-2">{resume.fileName}</p>

          <a
            href={resume.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            View Resume
          </a>
        </div>
      )}

      <ResumeUploader />
    </div>
  );
}