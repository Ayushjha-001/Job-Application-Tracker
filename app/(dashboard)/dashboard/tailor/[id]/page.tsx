import { getSingleJobAction,getResumeAction } from "@/utils/actions";
import TailorResumeForm from "@/components/TailorResume";
import Link from "next/link";
export default async function TailorResumePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const job = await getSingleJobAction(id);
  const resume= await getResumeAction()
  if (!job) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Job not found</h1>
      <p className="text-muted-foreground mt-2">
        The job you are trying to tailor a resume for does not exist.
      </p>
    </div>
  );
}

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-3xl font-bold">
        Tailor your resume according to job description
      </h1>

      <div className="rounded-lg border p-4">
        <h2 className="text-xl font-semibold">
          {job.position}
        </h2>

        <p>{job.company}</p>

        <p>{job.location}</p>

        <p>{job.mode}</p>
      </div>
      <div className="rounded-lg border p-4">
  <h3 className="font-semibold">Resume</h3>

  {resume ? (
    <div>
    <p>{resume.fileName}</p>
          <a
            href={resume.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            View Resume
          </a>
          </div>
  ) : (
    <div className="space-y-2">
    <p className="text-muted-foreground">
      No resume uploaded yet
    </p>

    <Link
      href="/resume-vault"
      className="text-primary underline"
    >
      Upload Resume
    </Link>
  </div>
  )}
</div>
        <TailorResumeForm
  jobId={job.id}
  initialJobDescription={job.jobDescription ?? ""}
/>
    </div>
  );
}