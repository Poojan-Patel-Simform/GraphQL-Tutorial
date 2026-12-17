'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { JOB_TYPE_OPTIONS } from '@/features/jobs/job-labels';
import type { JobType } from '@/types/domain';
import { useJobFilters } from '../hooks/use-job-filters';

type TextFilterProps = { id: string; label: string; value: string; onChange: (value: string) => void };

const TextFilter = ({ id, label, value, onChange }: TextFilterProps) => (
  <div className="flex min-w-40 flex-1 flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-medium">{label}</label>
    <Input id={id} type="search" value={value} onChange={(event) => onChange(event.target.value)} />
  </div>
);

export const JobFilterBar = () => {
  const { filters, setFilters, resetFilters } = useJobFilters();

  return (
    <form role="search" aria-label="Filter jobs" onSubmit={(event) => event.preventDefault()} className="flex flex-wrap items-end gap-3">
      <TextFilter id="job-title" label="Title" value={filters.title} onChange={(title) => setFilters({ title })} />
      <TextFilter id="job-company" label="Company" value={filters.company} onChange={(company) => setFilters({ company })} />
      <TextFilter id="job-location" label="Location" value={filters.location} onChange={(location) => setFilters({ location })} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="job-type" className="text-sm font-medium">Type</label>
        <Select id="job-type" value={filters.type ?? ''} onChange={(event) => setFilters({ type: (event.target.value || null) as JobType | null })}>
          <option value="">All types</option>
          {JOB_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </Select>
      </div>
      <div className="flex w-36 flex-col gap-1.5">
        <label htmlFor="job-salary" className="text-sm font-medium">Min salary</label>
        <Input id="job-salary" type="number" min={0} step={1000} value={filters.salary ?? ''} onChange={(event) => setFilters({ salary: event.target.value === '' ? null : Number(event.target.value) })} />
      </div>
      <Button variant="ghost" onClick={resetFilters}>Clear</Button>
    </form>
  );
};
