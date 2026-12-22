'use client';

import { useState } from 'react';
import type { MouseEvent } from 'react';
import { fitLine, kMeansStep, nearest, nextWords, spread, words } from '@/lib/trackLab';
import type { Point } from '@/lib/trackLab';
import styles from './projects.module.css';

const W = 640;
const H = 380;
// Checked for color-blind separation; centers also carry a number.
const GROUPS = ['#A3191F', '#2F6FB0', '#C98500'];
const RED = '#A3191F';

function clickPoint(event: MouseEvent<SVGSVGElement>): Point {
  const box = event.currentTarget.getBoundingClientRect();
  return { x: ((event.clientX - box.left) / box.width) * W, y: ((event.clientY - box.top) / box.height) * H };
}

const CLUSTER_POINTS: Point[] = [
  [96, 92], [122, 120], [148, 80], [170, 134], [112, 158], [190, 98], [140, 176],
  [452, 84], [486, 118], [520, 76], [540, 140], [470, 160], [566, 104], [508, 170],
  [262, 282], [298, 310], [330, 268], [362, 322], [286, 246], [344, 300], [390, 280],
].map(([x, y]) => ({ x, y }));
const STARTS: Point[] = [{ x: 60, y: 330 }, { x: 110, y: 345 }, { x: 160, y: 330 }];

export function ClusterLab() {
  const [points, setPoints] = useState(CLUSTER_POINTS);
  const [k, setK] = useState(3);
  const [centers, setCenters] = useState(STARTS);
  const [steps, setSteps] = useState(0);
  const start = (count: number) => { setK(count); setCenters(STARTS.slice(0, count)); setSteps(0); };
  const next = kMeansStep(points, centers);
  const settled = steps > 0 && next.every((c, i) => Math.hypot(c.x - centers[i].x, c.y - centers[i].y) < .5);
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className={`${styles.plot} ${styles.clickable}`} role="img"
        aria-label={`${points.length} points in ${k} groups after ${steps} rounds`}
        onClick={event => { const p = clickPoint(event); setPoints(all => [...all, p]); }}>
        <rect width={W} height={H} rx="10" fill="#FAF8F5" />
        {points.map((p, i) => {
          const c = centers[nearest(p, centers)];
          return <line key={i} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#00000014" />;
        })}
        {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="6" fill={GROUPS[nearest(p, centers)]} stroke="#fff" strokeWidth="2" />)}
        {centers.map((c, i) => (
          <g key={i} style={{ transform: `translate(${c.x}px,${c.y}px)`, transition: 'transform 500ms ease' }}>
            <circle r="15" fill="#fff" stroke={GROUPS[i]} strokeWidth="3" />
            <text textAnchor="middle" dy="4.5" style={{ fill: '#000', fontWeight: 700 }}>{i + 1}</text>
          </g>
        ))}
      </svg>
      <div className={styles.controls}>
        <button type="button" className={styles.main} onClick={() => { setCenters(next); setSteps(s => s + 1); }}>Run one round</button>
        <button type="button" onClick={() => { setPoints(CLUSTER_POINTS); start(k); }}>Reset</button>
        <label>Groups
          <select value={k} onChange={event => start(Number(event.target.value))}><option>2</option><option>3</option></select>
        </label>
      </div>
      <p className={styles.readout} aria-live="polite">
        Round {steps}. Typical distance to center: {Math.sqrt(spread(points, centers)).toFixed(0)}.
        {settled ? ' The groups have settled.' : ''}
      </p>
    </>
  );
}

const TREND_POINTS: Point[] = [
  [80, 300], [130, 262], [175, 285], [230, 228], [280, 240], [330, 190], [390, 202], [440, 146], [500, 160], [560, 104],
].map(([x, y]) => ({ x, y }));

export function TrendLab() {
  const [points, setPoints] = useState(TREND_POINTS);
  // SVG y runs downward, so flip it before fitting.
  const fit = fitLine(points.map(p => ({ x: p.x, y: H - p.y })));
  const at = (x: number) => fit ? H - (fit.slope * x + fit.intercept) : 0;
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className={`${styles.plot} ${styles.clickable}`} role="img"
        aria-label={fit ? `Scatter plot of ${points.length} points with a best-fit line, R squared ${fit.r2.toFixed(2)}` : 'Scatter plot'}
        onClick={event => { const p = clickPoint(event); setPoints(all => [...all, p]); }}>
        <defs><clipPath id="trend-area"><rect width={W} height={H} rx="10" /></clipPath></defs>
        <rect width={W} height={H} rx="10" fill="#FAF8F5" />
        <g clipPath="url(#trend-area)">
          {fit && points.map((p, i) => <line key={i} x1={p.x} x2={p.x} y1={p.y} y2={at(p.x)} stroke="#00000030" />)}
          {fit && <line x1="0" x2={W} y1={at(0)} y2={at(W)} stroke={RED} strokeWidth="2.5" />}
          {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="6" fill="#1F2421" stroke="#fff" strokeWidth="2" />)}
        </g>
      </svg>
      <div className={styles.controls}>
        <button type="button" className={styles.main} onClick={() => setPoints(all => [...all, { x: 590, y: 345 }])}>Add an outlier</button>
        <button type="button" onClick={() => setPoints(TREND_POINTS)}>Reset</button>
      </div>
      <p className={styles.readout} aria-live="polite">
        {fit ? <>R² = {fit.r2.toFixed(2)}. The line explains {Math.round(fit.r2 * 100)}% of the variation.</> : 'Add another point to fit a line.'}
      </p>
    </>
  );
}

const SAMPLE = 'We clean the data before we plot the data. We plot the results and we share the results. We train the model, test the model, and share the code.';

export function NextWordLab() {
  const [text, setText] = useState(SAMPLE);
  const [sentence, setSentence] = useState(['we']);
  const current = sentence[sentence.length - 1];
  const options = nextWords(text, current).slice(0, 5);
  const restart = (value: string) => setSentence([words(value)[0] ?? '']);
  return (
    <>
      <label className={styles.fieldLabel} htmlFor="training-text">Training text (edit it)</label>
      <textarea id="training-text" value={text} maxLength={2000}
        onChange={event => { setText(event.target.value); restart(event.target.value); }} />
      <p className={styles.sentence} aria-live="polite">{sentence.slice(0, -1).join(' ')} <b>{current}</b></p>
      <div className={styles.choices}>
        {options.map(option => (
          <button type="button" key={option.word} onClick={() => setSentence(all => [...all, option.word].slice(-24))}>
            <span>{option.word}</span>
            <span><span className={styles.bar} style={{ width: `${option.chance * 100}%` }} /></span>
            <span className={styles.chance}>{Math.round(option.chance * 100)}%</span>
          </button>
        ))}
        {!options.length && <p>Nothing follows this word in the text, so the model is stuck. Add more text or start over.</p>}
      </div>
      <div className={styles.controls}><button type="button" onClick={() => restart(text)}>Start over</button></div>
    </>
  );
}

const FEATURES = [
  { name: 'Event reminders', impact: 8, effort: 3 },
  { name: 'Teammate finder', impact: 9, effort: 7 },
  { name: 'Dark mode', impact: 3, effort: 2 },
  { name: 'Custom avatars', impact: 2, effort: 6 },
];

export function PriorityLab() {
  const [features, setFeatures] = useState(FEATURES);
  const set = (index: number, key: 'impact' | 'effort', value: number) =>
    setFeatures(all => all.map((f, i) => i === index ? { ...f, [key]: value } : f));
  const px = (effort: number) => 50 + (effort - 1) * 34;
  const py = (impact: number) => 330 - (impact - 1) * 33;
  const first = [...features].sort((a, b) => b.impact / b.effort - a.impact / a.effort)[0];
  return (
    <>
      <div className={styles.matrix}>
        <svg viewBox="0 0 400 380" className={styles.plot} role="img" aria-label="Features plotted by effort and impact">
          <rect x="30" y="14" width="350" height="336" rx="10" fill="#FAF8F5" />
          <line x1="203" x2="203" y1="14" y2="350" stroke="#00000020" /><line x1="30" x2="380" y1="182" y2="182" stroke="#00000020" />
          <text x="42" y="36">Do first</text><text x="368" y="36" textAnchor="end">Plan for it</text>
          <text x="42" y="340">Maybe later</text><text x="368" y="340" textAnchor="end">Skip</text>
          <text x="205" y="371" textAnchor="middle">Effort →</text>
          <text transform="translate(20 182) rotate(-90)" textAnchor="middle">Impact →</text>
          {features.map((f, i) => (
            <g key={f.name} style={{ transform: `translate(${px(f.effort)}px,${py(f.impact)}px)`, transition: 'transform 200ms' }}>
              <circle r="13" fill={f === first ? RED : '#1F2421'} stroke="#fff" strokeWidth="2" />
              <text textAnchor="middle" dy="4.5" style={{ fill: '#fff', fontWeight: 700 }}>{i + 1}</text>
            </g>
          ))}
        </svg>
        <div>
          {features.map((f, i) => (
            <div key={f.name} className={styles.feature}>
              <strong>{i + 1}. {f.name}</strong>
              {(['impact', 'effort'] as const).map(key => (
                <label key={key}>{key === 'impact' ? 'Impact' : 'Effort'}
                  <input type="range" min="1" max="10" value={f[key]} aria-label={`${f.name} ${key}`}
                    onChange={event => set(i, key, Number(event.target.value))} />
                  <span>{f[key]}</span>
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className={styles.readout} aria-live="polite">Build first: <strong>{first.name}</strong>, the most impact for the effort.</p>
      <div className={styles.controls}><button type="button" onClick={() => setFeatures(FEATURES)}>Reset</button></div>
    </>
  );
}
