'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { ReportFilters } from '@/data/reports';

export function useReport<T>(load: (filters: ReportFilters) => Promise<T>, filters: ReportFilters) {
  const [state, setState] = useState<{ data: T | null; error: boolean }>({ data: null, error: false });
  useEffect(() => {
    let current = true;
    load(filters).then(data => { if (current) setState({ data, error: false }); }).catch(() => { if (current) setState({ data: null, error: true }); });
    return () => { current = false; };
  }, [load, filters]);
  return state;
}

export function ReportPanel({ title, description, children, note }: { title: string; description: string; children: ReactNode; note?: string }) {
  return <section className='report-panel' aria-label={title}><header className='report-panel-heading'><div><p className='desk-eyebrow'>Hiring insights</p><h2>{title}</h2><p>{description}</p></div></header>{children}{note && <p className='report-method'>{note}</p>}</section>;
}

export function ReportState({ error, empty }: { error?: boolean; empty?: boolean }) {
  return <div className='report-state' role={error ? 'alert' : 'status'}><h3>{error ? 'This report couldn’t be loaded.' : empty ? 'No records in this view.' : 'Gathering your hiring data…'}</h3><p>{error ? 'Refresh the page to try again.' : empty ? 'Try another date range or clear the filters. Your records will appear here when they match.' : 'Preparing the figures for your selected filters.'}</p></div>;
}

export function ReportMetrics({ items }: { items: { label: string; value: string | number; context?: string }[] }) {
  return <dl className='report-metrics'>{items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd>{item.context && <p>{item.context}</p>}</div>)}</dl>;
}

export type BarRow = { label: string; value: number; detail?: string; tone?: 'neutral' | 'negative' };

export function RankedBars({ rows, total, unit = 'candidates', label = 'Candidate distribution' }: { rows: BarRow[]; total?: number; unit?: string; label?: string }) {
  const scale = total ?? Math.max(1, ...rows.map(row => row.value));
  return <div className='ranked-chart' role='group' aria-label={label}><div className='ranked-chart-head'><span>{label}</span><span>{unit === 'days' ? 'Average days' : 'Count / share'}</span></div><ul>{rows.map(row => <li key={row.label}><div className='ranked-chart-label'><span>{row.label}</span><span className='ranked-chart-value'>{row.value.toLocaleString()} {unit === 'days' ? 'days' : ''}{total !== undefined && <small>{total ? Math.round(row.value / total * 100) : 0}%</small>}</span></div><div className='ranked-chart-track' aria-hidden='true'><div className={`ranked-chart-bar ${row.tone ? `ranked-${row.tone}` : ''}`} style={{ width: `${scale ? Math.min(100, row.value / scale * 100) : 0}%` }} /></div>{row.detail && <p className='ranked-chart-detail'>{row.detail}</p>}</li>)}</ul></div>;
}
