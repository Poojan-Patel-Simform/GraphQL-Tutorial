import { NotFoundError } from '@/lib/errors';
import { createId } from '@/lib/id';
import { getDbSnapshot, updateDb } from '@/lib/mock-db';
import { getSessionUserWithRole } from '@/features/auth';
import { ROLE, type DbState, type Job } from '@/types/domain';
import type { JobFilters, JobWithApplicantCount } from '../types';
import type { JobInput } from '../schemas/job.schema';

export const EMPTY_JOB_FILTERS: JobFilters = { title: '', company: '', location: '', type: null, salary: null };

function matchesFilters(job: Job, filters: JobFilters): boolean {
  const includes = (value: string, term: string): boolean => value.toLowerCase().includes(term.trim().toLowerCase());
  if (!includes(job.title, filters.title)) return false;
  if (!includes(job.companyName, filters.company)) return false;
  if (!includes(job.location, filters.location)) return false;
  if (filters.type && job.type !== filters.type) return false;
  return filters.salary === null || job.salary >= filters.salary;
}

export function listJobs(state: DbState, filters: JobFilters = EMPTY_JOB_FILTERS): Job[] {
  return state.jobs.filter((job) => matchesFilters(job, filters));
}

export function listJobsWithApplicantCount(state: DbState): JobWithApplicantCount[] {
  return state.jobs.map((job) => ({
    ...job,
    applicantCount: state.applications.filter((application) => application.jobId === job.id).length,
  }));
}

export function getJobById(state: DbState, jobId: string): Job | undefined {
  return state.jobs.find((job) => job.id === jobId);
}

export function createJob(input: JobInput): Job {
  const admin = getSessionUserWithRole(ROLE.ADMIN);
  const job: Job = { ...input, id: createId('job'), createdById: admin.id, createdAt: new Date().toISOString() };
  updateDb((state) => ({ ...state, jobs: [job, ...state.jobs] }));
  return job;
}

export function deleteJob(jobId: string): void {
  getSessionUserWithRole(ROLE.ADMIN);
  if (!getJobById(getDbSnapshot(), jobId)) throw new NotFoundError('Job');
  updateDb((state) => ({
    ...state,
    jobs: state.jobs.filter((job) => job.id !== jobId),
    applications: state.applications.filter((application) => application.jobId !== jobId),
  }));
}
