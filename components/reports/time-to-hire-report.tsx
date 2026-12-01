'use client';
import { getTimeToHireReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { RankedBars, ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function TimeToHireReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getTimeToHireReport, filters);
  return <ReportPanel title='Time to hire' description='Compare the average elapsed time for candidates marked as hired.' note='Estimate based on profile creation and last update dates. A dedicated hire-date history is not recorded, so later profile edits can affect this measure.'>{!data ? <ReportState error={error} /> : <><ReportMetrics items={[{ label: 'Average elapsed time', value: data.totalHires ? `${data.avgTimeToHire} days` : '—' }, { label: 'Hired candidates', value: data.totalHires }]} />{data.totalHires ? <RankedBars label='Position' unit='days' rows={[...data.positionAverages].sort((a, b) => a.avgDays - b.avgDays).map(item => ({ label: item.position, value: item.avgDays, detail: `${item.count} ${item.count === 1 ? 'hire' : 'hires'} in this view` }))} /> : <ReportState empty />}</>}</ReportPanel>;
}
