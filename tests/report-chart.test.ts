import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countAxis } from '../lib/report-chart';
import { RankedBars } from '../components/reports/report-primitives';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

test('sparse monthly hire counts use a one-hire scale with integer ticks', () => {
  assert.deepEqual(countAxis([0, 0, 1]), { maximum: 1, ticks: [0, 1] });
  assert.deepEqual(countAxis([0, 0]), { maximum: 1, ticks: [0, 1] });
});

test('count scale includes the maximum without fractional ticks', () => {
  for (const maximum of [2, 5, 19, 111, 1000]) {
    const axis = countAxis([0, maximum]);
    assert.ok(axis.maximum >= maximum);
    assert.equal(axis.ticks[0], 0);
    assert.equal(axis.ticks.at(-1), axis.maximum);
    assert.ok(axis.ticks.every(Number.isInteger));
    assert.ok(axis.ticks.length <= 5);
  }
});

test('distribution bars keep full category names, counts and correct shares accessible', () => {
  const html = renderToStaticMarkup(createElement(RankedBars, { total: 10, label: 'Recruitment source', rows: [{ label: 'A very long recruitment source name', value: 3 }, { label: 'Other', value: 7 }] }));
  assert.match(html, /A very long recruitment source name/);
  assert.match(html, /30/);
  assert.match(html, /width:30%/);
  assert.match(html, /width:70%/);
});

test('zero-valued categories stay visible without invalid geometry', () => {
  const html = renderToStaticMarkup(createElement(RankedBars, { total: 0, rows: [{ label: 'New', value: 0 }] }));
  assert.match(html, /New/);
  assert.match(html, /width:0%/);
  assert.doesNotMatch(html, /NaN|Infinity/);
});
