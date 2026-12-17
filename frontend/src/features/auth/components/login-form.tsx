'use client';

import Link from 'next/link';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/constants/routes';
import { useLoginForm } from '../hooks/use-login-form';
import { DEMO_ADMIN_EMAIL, DEMO_PASSWORD, DEMO_USER_EMAIL } from '@/lib/mock-db-seed';

export const LoginForm = () => {
  const { form, formError, handleSubmit } = useLoginForm();
  const { register, formState } = form;
  const { errors, isSubmitting } = formState;

  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        {formError && <Alert>{formError}</Alert>}
        <Field id="login-email" label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field id="login-password" label="Password" error={errors.password?.message}>
          <Input type="password" autoComplete="current-password" {...register('password')} />
        </Field>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        New here?{' '}
        <Link href={ROUTES.register} className="font-medium text-primary underline">
          Create an account
        </Link>
      </p>
      <p className="mt-4 rounded-md bg-muted p-3 text-xs text-muted-foreground">
        Demo data: admin <code>{DEMO_ADMIN_EMAIL}</code>, user <code>{DEMO_USER_EMAIL}</code>, password <code>{DEMO_PASSWORD}</code>.
      </p>
    </Card>
  );
};
