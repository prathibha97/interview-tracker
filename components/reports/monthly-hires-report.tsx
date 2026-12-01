'use client';

import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getMonthlyHiresReport } from '@/actions/reports';
import type { ReportFilters } from '@/data/reports';
import { countAxis } from '@/lib/report-chart';
import { ReportMetrics, ReportPanel, ReportState, useReport } from './report-primitives';

export function MonthlyHiresReport({ filters }: { filters: ReportFilters }) {
  const { data, error } = useReport(getMonthlyHiresReport, filters);
  const axis = countAxis(data?.data.map(item => item.count) ?? []);
  const period = data?.data.length ? `${data.data[0].month} – ${data.data[data.data.length - 1].month}` : 'Selected period';
  return <ReportPanel title='Hiring over time' description='Monthly counts of candidates currently marked as hired.' note='Months are based on each hired candidate’s last profile update. Later edits can move a record between months; this is not a historical hiring-event log.'>{!data ? <ReportState error={error} /> : <>
    <ReportMetrics items={[{ label: 'Hired candidates', value: data.totalHires }, { label: 'Months in view', value: data.data.length }, { label: 'Monthly average', value: data.data.length ? (data.totalHires / data.data.length).toFixed(1) : '—' }]} />
    <div className='report-chart-title'><h3>Monthly hires</h3><span>{period}</span></div>
    {data.data.length ? <><div className='monthly-chart' role='group' aria-label={`Monthly hires, ${period}. ${data.totalHires} hired ${data.totalHires === 1 ? 'candidate' : 'candidates'}. Exact figures follow the chart.`}><ResponsiveContainer width='100%' height='100%' minWidth={0}><BarChart accessibilityLayer data={data.data} margin={{ top: 28, right: 12, left: -18, bottom: 0 }} barCategoryGap='35%'><CartesianGrid vertical={false} stroke='var(--border)' /><XAxis dataKey='month' axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} tickMargin={12} minTickGap={22} tickFormatter={month => String(month).split(' ')[0]} /><YAxis domain={[0, axis.maximum]} ticks={axis.ticks} allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} tickMargin={8} /><Tooltip cursor={{ fill: 'var(--accent)', opacity: 0.6 }} contentStyle={{ background: 'var(--popover)', color: 'var(--popover-foreground)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 13, padding: '10px 14px', boxShadow: 'none' }} formatter={value => [`${value} ${value === 1 ? 'hire' : 'hires'}`, 'Candidates']} /><Bar dataKey='count' name='Hires' fill='var(--primary)' maxBarSize={28} radius={[4, 4, 0, 0]} isAnimationActive={false}><LabelList dataKey='count' position='top' fill='var(--foreground)' fontSize={12} formatter={value => Number(value) > 0 ? String(value) : ''} /></Bar></BarChart></ResponsiveContainer></div>{data.totalHires === 0 && <p className='report-zero-note'>No hires recorded in this period. Zero months are included.</p>}<details className='report-figures'><summary>View monthly figures</summary><table><caption className='sr-only'>Monthly hires, {period}</caption><thead><tr><th scope='col'>Month</th><th scope='col'>Hires</th></tr></thead><tbody>{data.data.map(item => <tr key={item.month}><th scope='row'>{item.month}</th><td>{item.count}</td></tr>)}</tbody></table></details></> : <ReportState empty />}
  </>}</ReportPanel>;
}
