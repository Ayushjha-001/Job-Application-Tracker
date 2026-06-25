"use client";

import { formatJobDate } from "@/lib/format-date";
import { JobType } from "@/utils/types";
import { MapPin, Briefcase, CalendarDays, RadioTower } from "lucide-react";
import { Separator } from "./ui/separator";
import JobInfo from "./JobInfo";
import DeleteJobButton from "./DeleteJobButton";
import { GlassCard } from "@/components/ui/glass-card";
import { EditJobDialog } from "@/components/dialogs/edit-job-dialog";
import Link from "next/link";
import { Sparkles } from "lucide-react";

/** Job card — UTC-stable date formatting avoids hydration mismatch (React #418) */
function JobCard({ job }: { job: JobType }) {
  const date = formatJobDate(job.createdAt);

  return (
    <GlassCard variant="neutral" className="overflow-hidden">
      <div className="pb-2">
        <h3 className="flex items-center gap-2 text-md font-medium">
          <Briefcase className="h-5 w-5 text-primary" />
          {job.position}
        </h3>
        <p className="text-sm text-muted-foreground">{job.company}</p>
      </div>
      <Separator />

      <div className="grid grid-cols-2 gap-2 pt-2 pb-4">
        <JobInfo icon={<Briefcase className="h-4 w-4" />} text={job.mode} />
        <JobInfo icon={<MapPin className="h-4 w-4" />} text={job.location} />
        <JobInfo icon={<CalendarDays className="h-4 w-4" />} text={date} />
        <JobInfo icon={<RadioTower className="h-4 w-4" />} text={job.status} />
      </div>
      <div className="flex gap-4 flex-wrap">
  <EditJobDialog job={job} showTrigger />
  <DeleteJobButton job={job} />

 <Link
  href={`/dashboard/tailor/${job.id}`}
  className="
    inline-flex items-center justify-center gap-2
    rounded-2xl  
    bg-gradient-to-r from-violet-600 to-blue-600
    px-4 py-2
    text-sm font-medium text-white
    shadow-md shadow- purple-500/20
    transition-all duration-300
    hover:scale-105
    hover:shadow-lg hover:shadow-purple-500/40
  "
>
  <Sparkles className="h-4 w-4" />
  Tailor Resume
</Link>
</div>
    </GlassCard>
  );
}

export default JobCard;
