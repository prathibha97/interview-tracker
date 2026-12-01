'use client';
import { getInterviewOutcomeReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { readableStatus } from '@/lib/hiring';
import { RankedBars, ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function InterviewOutcomesReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getInterviewOutcomeReport, filters);
  return <ReportPanel title='What the feedback says' description='Interviewer recommendations from completed interviews.' note='Each recommendation is one feedback submission. Coverage means an interview has at least one submission; it does not mean every panel member has responded.'>{!data ? <ReportState error={error} /> : <><ReportMetrics items={[{ label: 'Completed interviews', value: data.totalInterviews }, { label: 'Feedback submissions', value: data.totalFeedback }, { label: 'Interviews with feedback', value: data.totalInterviews ? `${Math.round(data.interviewsWithFeedback / data.totalInterviews * 100)}%` : '—', context: `${data.interviewsWithFeedback} of ${data.totalInterviews} interviews` }]} />{data.totalFeedback ? <RankedBars total={data.totalFeedback} unit='submissions' label='Recommendation' rows={data.data.map(item => ({ label: readableStatus(item.recommendation), value: item.count, tone: item.recommendation.includes('NO_HIRE') ? 'negative' : item.recommendation === 'NO_DECISION' ? 'neutral' : undefined }))} /> : <ReportState empty />}</>}</ReportPanel>;
}
