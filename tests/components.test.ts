import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DataTable, type AppColumnDef } from '../components/ui/data-table';
import { Calendar } from '../components/ui/calendar';

test('TanStack v9 renders candidate cells with their row data', () => {
  const columns: AppColumnDef<{ name: string }>[] = [{ accessorKey: 'name', header: 'Name', cell: ({ row }) => row.original.name }];
  const html = renderToStaticMarkup(createElement(DataTable<{ name: string }>, { columns, data: [{ name: 'Nadia Perera' }, { name: 'Alex Chen' }] }));
  assert.match(html, /Nadia Perera/);
  assert.match(html, /Alex Chen/);
  assert.equal((html.match(/data-slot="table-row"/g) || []).length, 3);
});

test('DayPicker v10 renders a selected day and accessible month navigation', () => {
  const selected = new Date(2026, 11, 1);
  const html = renderToStaticMarkup(createElement(Calendar, { mode: 'single', selected, defaultMonth: selected }));
  assert.match(html, /December 2026/);
  assert.match(html, /aria-selected="true"/);
  assert.match(html, /Go to the Previous Month/i);
  assert.match(html, /Go to the Next Month/i);
});
