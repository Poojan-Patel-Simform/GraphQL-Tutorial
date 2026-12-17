import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JOB_TYPE_LABELS } from '@/features/jobs/job-labels';
import { adminJobPath } from '@/constants/routes';
import { formatDate } from '@/lib/format';
import type { JobWithApplicantCount } from '@/features/jobs/types';

type AdminJobRowProps = { job: JobWithApplicantCount; onRemove: (job: JobWithApplicantCount) => void };

export const AdminJobRow = ({ job, onRemove }: AdminJobRowProps) => (
  <tr className="border-t border-border">
    <td className="px-4 py-3">
      <Link href={adminJobPath(job.id)} className="font-medium hover:underline">
        {job.title}
      </Link>
      <div className="text-xs text-muted-foreground">{job.companyName}</div>
    </td>
    <td className="hidden px-4 py-3 text-sm sm:table-cell">{JOB_TYPE_LABELS[job.type]}</td>
    <td className="hidden px-4 py-3 text-sm md:table-cell">{formatDate(job.createdAt)}</td>
    <td className="px-4 py-3 text-sm">
      <Link href={adminJobPath(job.id)} className="text-primary underline">
        {job.applicantCount} {job.applicantCount === 1 ? 'applicant' : 'applicants'}
      </Link>
    </td>
    <td className="px-4 py-3 text-right">
      <Button variant="ghost" className="text-destructive" onClick={() => onRemove(job)} aria-label={`Remove ${job.title}`}>
        Remove
      </Button>
    </td>
  </tr>
);
