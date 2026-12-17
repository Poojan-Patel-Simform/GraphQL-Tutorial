import type { FieldValues, UseFormReturn } from 'react-hook-form';

export type FormHookResult<TValues extends FieldValues> = {
  form: UseFormReturn<TValues>;
  formError: string | null;
  handleSubmit: ReturnType<UseFormReturn<TValues>['handleSubmit']>;
};
