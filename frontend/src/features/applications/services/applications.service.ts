import { ConflictError, NotFoundError } from '@/lib/errors';
import { createId } from '@/lib/id';
import { getDbSnapshot, toSessionUser, updateDb } from '@/lib/mock-db';
import { getSessionUserWithRole } from '@/features/auth';
import { ROLE, type Application, type DbState } from '@/types/domain';
import type { Applicant, AppliedJob } from '../types';

export function getApplication(state: DbState, input: { userId: string; jobId: string }): Application | undefined {
  return state.applications.find(
    (application) => application.userId === input.userId && application.jobId === input.jobId,
  );
}

export function listAppliedJobs(state: DbState, userId: string): AppliedJob[] {
  return state.applications
    .filter((application) => application.userId === userId)
    .flatMap((application) => {
      const job = state.jobs.find((candidate) => candidate.id === application.jobId);
      return job ? [{ application, job }] : [];
    });
}

export function listApplicants(state: DbState, jobId: string): Applicant[] {
  return state.applications
    .filter((application) => application.jobId === jobId)
    .flatMap((application) => {
      const user = state.users.find((candidate) => candidate.id === application.userId);
      return user ? [{ application, user: toSessionUser(user) }] : [];
    });
}

export function createApplication(jobId: string): Application {
  const user = getSessionUserWithRole(ROLE.USER);
  const state = getDbSnapshot();
  if (!state.jobs.some((job) => job.id === jobId)) throw new NotFoundError('Job');
  if (getApplication(state, { userId: user.id, jobId })) throw new ConflictError('You already applied to this job');
  const application: Application = { id: createId('application'), jobId, userId: user.id, createdAt: new Date().toISOString() };
  updateDb((current) => ({ ...current, applications: [...current.applications, application] }));
  return application;
}

export function deleteApplication(jobId: string): void {
  const user = getSessionUserWithRole(ROLE.USER);
  const existing = getApplication(getDbSnapshot(), { userId: user.id, jobId });
  if (!existing) throw new NotFoundError('Application');
  updateDb((current) => ({
    ...current,
    applications: current.applications.filter((application) => application.id !== existing.id),
  }));
}
