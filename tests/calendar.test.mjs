import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

async function load(path, replacements = {}) {
  let source = await readFile(new URL(path, import.meta.url), 'utf8');
  for (const [from, to] of Object.entries(replacements)) source = source.replace(from, to);
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  return 'data:text/javascript;base64,' + Buffer.from(outputText).toString('base64');
}
const dates = await load('../src/lib/eventDates.ts');
const { buildCalendar, campusInstant, clockTimes } = await import(await load('../src/lib/calendar.ts', { './eventDates': dates }));
const { prepareEvents } = await import(await load('../src/lib/eventList.ts', { './eventDates': dates }));

const event = { id: 'a1', title: 'Kickoff', description: '', date: '2027-01-12', time: '7:30 PM', location: 'Pomerene 260', type: 'meeting' };
const now = new Date('2026-12-22T12:00:00Z');

test('clock times are read from free-form text', () => {
  assert.deepEqual(clockTimes('7:30 PM'), [1170]);
  assert.deepEqual(clockTimes('12:00 AM - 12 p.m.'), [0, 720]);
  assert.deepEqual(clockTimes('TBA'), []);
});

test('campus times convert to UTC in winter, summer and around DST', () => {
  assert.equal(campusInstant('2027-01-12', 1170).toISOString(), '2027-01-13T00:30:00.000Z');
  assert.equal(campusInstant('2027-07-01', 1170).toISOString(), '2027-07-01T23:30:00.000Z');
  assert.equal(campusInstant('2027-03-14', 60).toISOString(), '2027-03-14T06:00:00.000Z');
  assert.equal(campusInstant('2027-03-14', 180).toISOString(), '2027-03-14T07:00:00.000Z');
  assert.equal(campusInstant('2027-11-07', 180).toISOString(), '2027-11-07T08:00:00.000Z');
});

test('calendar files escape text, fold long lines and skip undated events', () => {
  const text = buildCalendar([
    { ...event, description: 'Food, games; and\nmore \\ ' + 'é'.repeat(80) },
    { ...event, id: 'b2', time: '' }, { ...event, id: 'c3', date: '' },
  ], 'https://x.test', now);
  assert.match(text, /DTSTART:20270113T003000Z\r\nDTEND:20270113T013000Z/);
  assert.match(text, /DTSTART;VALUE=DATE:20270112/);
  assert.doesNotMatch(text, /c3@/);
  assert.ok(text.split('\r\n').every(line => Buffer.byteLength(line) <= 75));
  assert.ok(text.replace(/\r\n /g, '').includes('Food\\, games\\; and\\nmore \\\\ é'));
});

test('weekly meetings are hidden and Airtable dates are shown as entered', () => {
  const { upcoming } = prepareEvents([
    event, { ...event, id: 'w', title: 'General Meeting' },
    { ...event, id: 'd', title: 'Data I/O', date: '2027-02-20', type: 'competition' },
  ], now);
  assert.deepEqual(upcoming.map(item => [item.id, item.date, item.time]), [['a1', '2027-01-12', '7:30 PM'], ['d', '2027-02-20', '7:30 PM']]);
  assert.doesNotMatch(buildCalendar([upcoming[1]], 'https://x.test', now), /DTEND/);
});
