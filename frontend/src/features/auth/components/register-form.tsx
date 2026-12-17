'use client';

import Link from 'next/link';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/constants/routes';
import { useRegisterForm } from '../hooks/use-register-form';

export const RegisterForm = () => {
  const { form, formError, handleSubmit } = useRegisterForm();
  const { register, formState } = form;
  const { errors, isSubmitting } = formState;

  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="text-2xl font-semibold">Create your account</h1>
      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        {formError && <Alert>{formError}</Alert>}
        <Field id="register-name" label="Name" error={errors.name?.message}>
          <Input autoComplete="name" {...register('name')} />
        </Field>
        <Field id="register-email" label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field id="register-password" label="Password" error={errors.password?.message}>
          <Input type="password" autoComplete="new-password" {...register('password')} />
        </Field>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Register'}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        Already registered?{' '}
        <Link href={ROUTES.login} className="font-medium text-primary underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
};
