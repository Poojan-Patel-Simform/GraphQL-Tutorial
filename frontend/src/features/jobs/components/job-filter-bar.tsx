'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { JOB_TYPE_OPTIONS } from '@/features/jobs/job-labels';
import type { JobType } from '@/types/domain';
import { useJobFilters } from '../hooks/use-job-filters';

export const JobFilterBar = () => {
  const { filters, setFilters, resetFilters } = useJobFilters();

  return (
    <form role="search" aria-label="Filter jobs" onSubmit={(event) => event.preventDefault()} className="flex flex-wrap items-end gap-3">
      <div className="flex min-w-48 flex-1 flex-col gap-1.5">
        <label htmlFor="job-search" className="text-sm font-medium">Search</label>
        <Input id="job-search" type="search" placeholder="Title, company or location" value={filters.query} onChange={(event) => setFilters({ query: event.target.value })} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="job-type" className="text-sm font-medium">Type</label>
        <Select id="job-type" value={filters.type ?? ''} onChange={(event) => setFilters({ type: (event.target.value || null) as JobType | null })}>
          <option value="">All types</option>
          {JOB_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </Select>
      </div>
      <label className="flex h-10 items-center gap-2 text-sm font-medium">
        <input type="checkbox" checked={filters.isRemote} onChange={(event) => setFilters({ isRemote: event.target.checked })} />
        Remote only
      </label>
      <Button variant="ghost" onClick={resetFilters}>Clear</Button>
    </form>
  );
};
