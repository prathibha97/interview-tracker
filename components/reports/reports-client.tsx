'use client';

import { useMemo, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { CandidateStatusReport } from './candidate-status-report';
import { ReportFilters } from './report-filters';
import { SourcesReport } from './sources-report';
import { PositionsReport } from './positions-report';
import { TimeToHireReport } from './time-to-hire-report';
import { InterviewOutcomesReport } from './interview-outcomes-report';
import { MonthlyHiresReport } from './monthly-hires-report';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ReportFilters as Filters } from '@/data/reports';

const reportTabs = [
  { id: 'candidate-status', label: 'Candidate status', component: CandidateStatusReport },
  { id: 'sources', label: 'Sources', component: SourcesReport },
  { id: 'positions', label: 'Positions', component: PositionsReport },
  { id: 'time-to-hire', label: 'Time to hire', component: TimeToHireReport },
  { id: 'interview-outcomes', label: 'Interview feedback', component: InterviewOutcomesReport },
  { id: 'monthly-hires', label: 'Monthly hires', component: MonthlyHiresReport },
];

function filterDate(value?: string, end = false) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T${end ? '23:59:59.999' : '00:00:00'}`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function ReportsClient({ positions, sources, searchParams }: { positions: { id: string; title: string }[]; sources: string[]; searchParams: { startDate?: string; endDate?: string; positionId?: string; source?: string; tab?: string } }) {
  const router = useRouter();
  const pathname = usePathname();
  const urlParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const activeTab = reportTabs.some(item => item.id === searchParams.tab) ? searchParams.tab : 'candidate-status';
  const filters: Filters = useMemo(() => ({ startDate: filterDate(searchParams.startDate), endDate: filterDate(searchParams.endDate, true), positionId: searchParams.positionId && !['All', '$undefined'].includes(searchParams.positionId) ? searchParams.positionId : undefined, source: searchParams.source && !['All', '$undefined'].includes(searchParams.source) ? searchParams.source : undefined }), [searchParams.startDate, searchParams.endDate, searchParams.positionId, searchParams.source]);
  const filterKey = JSON.stringify(filters);
  return <div className='reports-page'><div className='desk-pagehead'><div><p className='desk-eyebrow'>A clearer view</p><h1>Reports</h1><p>Understand your pipeline, one useful measure at a time.</p></div></div><ReportFilters key={filterKey} positions={positions} sources={sources} activeFilters={filters} /><Tabs value={activeTab} onValueChange={value => { const next = new URLSearchParams(urlParams.toString()); next.set('tab', value); startTransition(() => router.push(`${pathname}?${next.toString()}`, { scroll: false })); }} aria-busy={pending}><TabsList className='reports-tabs' aria-label='Report type'>{reportTabs.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}</TabsList>{reportTabs.map(({ id, component: Report }) => <TabsContent key={id} value={id}><Report key={`${id}-${filterKey}`} filters={filters} /></TabsContent>)}</Tabs></div>;
}
