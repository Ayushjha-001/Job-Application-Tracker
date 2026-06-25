"use server";

import prisma from "./db";
import { auth } from "@clerk/nextjs/server";
import { JobType, CreateAndEditJobType, createAndEditJobSchema } from "./types";
// import { ai } from "@/lib/openai";
import { redirect } from "next/navigation";
import { ai } from "@/lib/gemini";
import { invalidateUserJobCaches } from "@/lib/invalidate-jobs-server";
import {
  getCachedJobs,
  getCachedJob,
  getCachedStats,
  getCachedCharts,
  getCachedJobFilterOptions,
  type StatsResult,
} from "@/lib/jobs/queries";
import type { JobFilterOptions } from "@/lib/jobs/filter-types";


async function authenticateAndRedirect(): Promise<string> {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  return userId;
}

export async function createJobAction(
  values: CreateAndEditJobType
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    createAndEditJobSchema.parse(values);
    const job: JobType = await prisma.job.create({
      data: {
        ...values,
        clerkId: userId,
      },
    });
    await invalidateUserJobCaches(userId, job.id);
    return job;
  } catch (error) {
    console.error(error);
    return null;
  }
}
export async function createResumeAction(
  fileName: string,
  fileUrl: string,
) {
  const userId = await authenticateAndRedirect();

  try {
    const resume = await prisma.resume.upsert({
      where: {
        clerkId: userId,
      },
      update: {
        fileName,
        fileUrl,
      },
      create: {
        clerkId: userId,
        fileName,
        fileUrl,
      },
    });
    return resume;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function getResumeAction() {
  const userId = await authenticateAndRedirect();

  try {
    return await prisma.resume.findUnique({
      where: {
        clerkId: userId,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}
export async function tailorResumeAction(
  jobDescription: string
) {
   const userId = await authenticateAndRedirect();
  const resume = await getResumeAction();

  if (!resume) {
    return "No resume found. Please upload a resume first.";
  }

  const today = new Date();

today.setHours(0, 0, 0, 0);

const generationsToday =
  await prisma.resumeGeneration.count({
    where: {
      clerkId: userId,
      createdAt: {
        gte: today,
      },
    },
  });

if (generationsToday >= 3) {
  return "Daily resume generation limit reached. Please try again tomorrow.";
}

  try {
    const pdfResponse = await fetch(resume.fileUrl);
    const pdfBuffer = await pdfResponse.arrayBuffer();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "application/pdf",
            data: Buffer.from(pdfBuffer).toString("base64"),
          },
        },
        {
          text: `
You are an expert ATS resume writer.

Analyze the attached resume PDF and the job description below.

Job Description:
${jobDescription}

Instructions:
- Keep all information truthful.
- Do not invent projects, experience, skills, education, certifications, or achievements.
- Rewrite the professional summary to better match the role.
- Highlight the most relevant skills.
- Improve experience bullet points using stronger action verbs.
- Naturally incorporate important ATS keywords from the job description.
- Optimize formatting for ATS systems.
- Return a complete tailored resume.

Return only the final tailored resume.
          `,
        },
      ],
    });

    await prisma.resumeGeneration.create({
  data: {
    clerkId: userId,
  },
});
    return response.text;
  } catch (error) {
    console.error(error);
    return "Unable to generate tailored resume right now. Please try again.";
  }
}



// export async function testOpenAIAction() {
//   const response = await ai.responses.create({
//     model: "gpt-5-mini",
//     input: "Say hello from OpenAI",
//   });

//   return response.output_text;
// }

type GetAllJobsActionTypes = {
  search?: string;
  jobStatus?: string;
  jobMode?: string;
  monthYear?: string;
  page?: number;
  limit?: number;
};

export async function getAllJobsAction({
  search,
  jobStatus,
  jobMode,
  monthYear,
  page = 1,
  limit = 10,
}: GetAllJobsActionTypes): Promise<{
  jobs: JobType[];
  count: number;
  page: number;
  totalPages: number;
}> {
  const userId = await authenticateAndRedirect();

  try {
    return await getCachedJobs(
      userId,
      search ?? "",
      jobStatus ?? "all",
      jobMode ?? "all",
      monthYear ?? "all",
      page,
      limit
    );
  } catch (error) {
    console.error(error);
    return { jobs: [], count: 0, page: 1, totalPages: 0 };
  }
}

export async function getJobFilterOptionsAction(): Promise<JobFilterOptions> {
  const userId = await authenticateAndRedirect();

  try {
    return await getCachedJobFilterOptions(userId);
  } catch (error) {
    console.error(error);
    return { months: [] };
  }
}

export async function deleteJobAction(id: string): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    const job: JobType = await prisma.job.delete({
      where: { id, clerkId: userId },
    });
    await invalidateUserJobCaches(userId, id);
    return job;
  } catch {
    return null;
  }
}

export async function getSingleJobAction(id: string): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  let job: JobType | null = null;
  try {
    job = await getCachedJob(userId, id);
  } catch {
    job = null;
  }

  if (!job) {
    redirect("/dashboard");
  }
  return job;
}

export async function updateJobAction(
  id: string,
  values: CreateAndEditJobType
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    createAndEditJobSchema.parse(values);
    const job: JobType = await prisma.job.update({
      where: { id, clerkId: userId },
      data: { ...values },
    });
    await invalidateUserJobCaches(userId, id);
    return job;
  } catch {
    return null;
  }
}

export async function updateJobDescriptionAction(
  id: string,
  jobDescription: string
): Promise<JobType | null> {
  const userId = await authenticateAndRedirect();

  try {
    const job = await prisma.job.update({
      where: {
        id,
        clerkId: userId,
      },
      data: {
        jobDescription,
      },
    });

    await invalidateUserJobCaches(userId, id);

    return job;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function getStatsAction(): Promise<StatsResult> {
  const userId = await authenticateAndRedirect();

  try {
    return await getCachedStats(userId);
  } catch {
    redirect("/dashboard");
  }
}

export async function getChartsDataAction(): Promise<
  Array<{ date: string; count: number }>
> {
  const userId = await authenticateAndRedirect();

  try {
    return await getCachedCharts(userId);
  } catch {
    redirect("/dashboard");
  }
}

export async function getAllJobsForDownloadAction(): Promise<JobType[]> {
  const userId = await authenticateAndRedirect();

  try {
    return await prisma.job.findMany({
      where: { clerkId: userId },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}
