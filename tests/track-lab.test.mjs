import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../src/lib/trackLab.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const lab = await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));

test('k-means never makes the groups looser and settles', () => {
  const points = [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 9, y: 9 }, { x: 10, y: 9 }];
  let centers = [{ x: 0, y: 0 }, { x: 3, y: 3 }];
  let last = lab.spread(points, centers);
  for (let i = 0; i < 6; i++) {
    centers = lab.kMeansStep(points, centers);
    const now = lab.spread(points, centers);
    assert.ok(now <= last + 1e-9);
    last = now;
  }
  assert.deepEqual(centers, [{ x: 1.5, y: 1 }, { x: 9.5, y: 9 }]);
});
test('line fit recovers a known line and handles undefined lines', () => {
  const fit = lab.fitLine([0, 1, 2, 3].map(x => ({ x, y: 2 * x + 1 })));
  assert.ok(Math.abs(fit.slope - 2) < 1e-9 && Math.abs(fit.intercept - 1) < 1e-9 && Math.abs(fit.r2 - 1) < 1e-9);
  assert.equal(lab.fitLine([{ x: 1, y: 1 }]), null);
  assert.equal(lab.fitLine([{ x: 1, y: 1 }, { x: 1, y: 5 }]), null);
});
test('next-word chances come from the text and add up to 1', () => {
  const next = lab.nextWords('We clean data. We plot data. We clean code.', 'we');
  assert.equal(next[0].word, 'clean');
  assert.ok(Math.abs(next[0].chance - 2 / 3) < 1e-9);
  assert.ok(Math.abs(next.reduce((s, n) => s + n.chance, 0) - 1) < 1e-9);
  assert.deepEqual(lab.nextWords('one two', 'missing'), []);
});
