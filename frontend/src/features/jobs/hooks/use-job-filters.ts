'use client';

import { parseAsBoolean, parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs';
import { JOB_TYPE } from '@/types/domain';
import type { JobFilters } from '../types';

const filterParsers = {
  search: parseAsString.withDefault(''),
  type: parseAsStringLiteral(Object.values(JOB_TYPE)),
  remote: parseAsBoolean.withDefault(false),
};

type JobFilterControls = {
  filters: JobFilters;
  setFilters: (patch: Partial<JobFilters>) => void;
  resetFilters: () => void;
};

export function useJobFilters(): JobFilterControls {
  const [params, setParams] = useQueryStates(filterParsers);
  const filters: JobFilters = { query: params.search, type: params.type, isRemote: params.remote };

  const setFilters = (patch: Partial<JobFilters>): void => {
    const next = { ...filters, ...patch };
    void setParams({ search: next.query || null, type: next.type, remote: next.isRemote || null });
  };
  const resetFilters = (): void => {
    void setParams({ search: null, type: null, remote: null });
  };

  return { filters, setFilters, resetFilters };
}
