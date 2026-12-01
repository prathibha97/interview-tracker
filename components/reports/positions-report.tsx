'use client';
import { getPositionReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { RankedBars, ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function PositionsReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getPositionReport, filters);
  return <ReportPanel title='Candidates by position' description='See how candidates are distributed across the roles you’re hiring for.' note='Candidates without an assigned position are excluded.'>{!data ? <ReportState error={error} /> : <><ReportMetrics items={[{ label: 'Candidates with a position', value: data.totalCandidates }, { label: 'Positions represented', value: data.data.length }]} />{data.totalCandidates ? <RankedBars total={data.totalCandidates} label='Position' rows={data.data.map(item => ({ label: item.position, value: item.count }))} /> : <ReportState empty />}</>}</ReportPanel>;
}
