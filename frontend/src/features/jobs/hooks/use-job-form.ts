'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/lib/errors';
import { JOB_TYPE } from '@/types/domain';
import { jobSchema, type JobInput } from '../schemas/job.schema';
import { createJob } from '../services/jobs.service';
import type { FormHookResult } from '@/types/form';

export function useJobForm(): FormHookResult<JobInput> {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<JobInput>({
    resolver: zodResolver(jobSchema),
    defaultValues: { title: '', companyName: '', location: '', type: JOB_TYPE.FULL_TIME, isRemote: false, description: '' },
  });

  const handleSubmit = form.handleSubmit((values) => {
    try {
      createJob(values);
      router.replace(ROUTES.adminJobs);
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  return { form, formError, handleSubmit };
}
