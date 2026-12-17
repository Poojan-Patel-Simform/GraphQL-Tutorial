"use client";

import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { ListSkeleton } from "@/components/shared/list-skeleton";
import { useJobFilters } from "../hooks/use-job-filters";
import type { Job, JobFilters } from "../types";
import { JobCard } from "./job-card";
import { useSearchJobsQuery, type SearchJobsInput, type SearchJobsQuery } from "@/gql/generated";
import type { JobType } from "@/types/domain";

type JobListProps = { renderActions?: (job: Job) => ReactNode };

type GqlJob = SearchJobsQuery["searchJobs"][number];

const toJob = (job: GqlJob): Job => ({
  id: job.id,
  title: job.title,
  description: job.description,
  location: job.location,
  type: job.type as JobType,
  isRemote: job.remote,
  salary: job.salary,
  companyName: job.company.name,
  createdById: "",
  createdAt: String(job.createdAt),
});

const toSearchInput = (filters: JobFilters): SearchJobsInput => ({
  title: filters.title || undefined,
  company: filters.company || undefined,
  location: filters.location || undefined,
  type: filters.type as SearchJobsInput["type"],
  salary: filters.salary ?? undefined,
});

export const JobList = ({ renderActions }: JobListProps) => {
  const { filters } = useJobFilters();
  const { data, previousData, loading: isLoading } = useSearchJobsQuery({
    variables: { input: toSearchInput(filters) },
  });

  const currentData = data ?? previousData;
  if (isLoading && !currentData) return <ListSkeleton />;
  const jobs = (currentData?.searchJobs ?? []).map(toJob);
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No jobs found"
        message="Try a different search or clear the filters."
      />
    );
  }
  return (
    <ul className="flex flex-col gap-4">
      {jobs.map((job) => (
        <li key={job.id}>
          <JobCard job={job} actions={renderActions?.(job)} />
        </li>
      ))}
    </ul>
  );
};
