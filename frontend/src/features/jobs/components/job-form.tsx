'use client';

import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { JOB_TYPE_OPTIONS } from '@/features/jobs/job-labels';
import { useJobForm } from '../hooks/use-job-form';

export const JobForm = () => {
  const { form, formError, handleSubmit } = useJobForm();
  const { register, formState } = form;
  const { errors, isSubmitting } = formState;

  return (
    <Card className="w-full max-w-2xl">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {formError && <Alert>{formError}</Alert>}
        <Field id="job-title" label="Title" error={errors.title?.message}>
          <Input {...register('title')} />
        </Field>
        <Field id="job-company" label="Company" error={errors.companyName?.message}>
          <Input {...register('companyName')} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="job-location" label="Location" error={errors.location?.message}>
            <Input {...register('location')} />
          </Field>
          <Field id="job-type-field" label="Type" error={errors.type?.message}>
            <Select {...register('type')}>
              {JOB_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </Select>
          </Field>
        </div>
        <Field id="job-salary" label="Yearly salary (USD)" error={errors.salary?.message}>
          <Input type="number" inputMode="numeric" min={0} {...register('salary', { valueAsNumber: true })} />
        </Field>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" {...register('isRemote')} />
          Remote friendly
        </label>
        <Field id="job-description" label="Description" error={errors.description?.message}>
          <Textarea {...register('description')} />
        </Field>
        <Button type="submit" disabled={isSubmitting} className="self-start">
          {isSubmitting ? 'Adding job…' : 'Add job'}
        </Button>
      </form>
    </Card>
  );
};
