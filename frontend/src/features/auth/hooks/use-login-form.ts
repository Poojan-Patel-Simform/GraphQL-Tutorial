'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/lib/errors';
import { loginSchema, type LoginInput } from '../schemas/login.schema';
import { createSession } from '../services/auth.service';
import { ROLE } from '@/types/domain';
import type { FormHookResult } from '@/types/form';

export function useLoginForm(): FormHookResult<LoginInput> {
  const router = useRouter();
  const nextPath = useSearchParams().get('next');
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleSubmit = form.handleSubmit((values) => {
    try {
      const user = createSession(values);
      const fallback = user.role === ROLE.ADMIN ? ROUTES.adminJobs : ROUTES.jobs;
      router.replace(nextPath?.startsWith('/') && !nextPath.startsWith('//') ? nextPath : fallback);
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  return { form, formError, handleSubmit };
}
