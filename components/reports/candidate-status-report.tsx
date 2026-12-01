'use client';
import { getCandidateStatusReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { readableStatus } from '@/lib/hiring';
import { RankedBars, ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function CandidateStatusReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getCandidateStatusReport, filters);
  return <ReportPanel title='Where candidates stand' description='The current status of candidates in your selected view.'>{!data ? <ReportState error={error} /> : <><ReportMetrics items={[{ label: 'Candidates', value: data.totalCandidates }, { label: 'In process', value: data.data.find(item => item.status === 'IN_PROCESS')?.count ?? 0 }, { label: 'Hired', value: data.data.find(item => item.status === 'HIRED')?.count ?? 0 }]} />{data.totalCandidates ? <RankedBars total={data.totalCandidates} label='Candidate status' rows={data.data.map(item => ({ label: readableStatus(item.status), value: item.count, tone: ['REJECTED', 'WITHDRAWN'].includes(item.status) ? 'neutral' : undefined }))} /> : <ReportState empty />}</>}</ReportPanel>;
}
