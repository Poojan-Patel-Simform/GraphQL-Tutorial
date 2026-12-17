'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROUTES } from '@/constants/routes';
import { ValidationError, getErrorMessage } from '@/lib/errors';
import { registerSchema, type RegisterInput } from '../schemas/register.schema';
import { createUser } from '../services/auth.service';
import type { FormHookResult } from '@/types/form';

export function useRegisterForm(): FormHookResult<RegisterInput> {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const handleSubmit = form.handleSubmit((values) => {
    try {
      createUser(values);
      router.replace(ROUTES.jobs);
    } catch (error) {
      if (error instanceof ValidationError) {
        Object.entries(error.fieldErrors).forEach(([field, message]) =>
          form.setError(field as keyof RegisterInput, { message }),
        );
        return;
      }
      setFormError(getErrorMessage(error));
    }
  });

  return { form, formError, handleSubmit };
}
