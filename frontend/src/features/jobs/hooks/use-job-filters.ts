'use client';

import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs';
import { JOB_TYPE } from '@/types/domain';
import type { JobFilters } from '../types';

const filterParsers = {
  title: parseAsString.withDefault(''),
  company: parseAsString.withDefault(''),
  location: parseAsString.withDefault(''),
  type: parseAsStringLiteral(Object.values(JOB_TYPE)),
  salary: parseAsInteger,
};

type JobFilterControls = {
  filters: JobFilters;
  setFilters: (patch: Partial<JobFilters>) => void;
  resetFilters: () => void;
};

export function useJobFilters(): JobFilterControls {
  const [params, setParams] = useQueryStates(filterParsers);
  const filters: JobFilters = { ...params };

  const setFilters = (patch: Partial<JobFilters>): void => {
    const next = { ...filters, ...patch };
    void setParams({
      title: next.title || null,
      company: next.company || null,
      location: next.location || null,
      type: next.type,
      salary: next.salary,
    });
  };
  const resetFilters = (): void => {
    void setParams({ title: null, company: null, location: null, type: null, salary: null });
  };

  return { filters, setFilters, resetFilters };
}
