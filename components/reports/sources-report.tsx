'use client';
import { getSourceReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { RankedBars, ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function SourcesReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getSourceReport, filters);
  return <ReportPanel title='Where candidates come from' description='Compare the recruitment sources recorded on candidate profiles.' note='Candidates without a recorded source are excluded. All recorded sources are shown.'>{!data ? <ReportState error={error} /> : <><ReportMetrics items={[{ label: 'Candidates with a source', value: data.totalCandidates }, { label: 'Recruitment sources', value: data.data.length }]} />{data.totalCandidates ? <RankedBars total={data.totalCandidates} label='Recruitment source' rows={data.data.map(item => ({ label: item.source, value: item.count }))} /> : <ReportState empty />}</>}</ReportPanel>;
}
