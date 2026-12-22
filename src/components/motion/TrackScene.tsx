import styles from './scene.module.css';

const RED = '#B3132B';
const GOLD = '#FFC653';
const BLUE = '#8FAEF5';
const INK = '#1C1C1E';
const PALE = '#E1E5ED';
const COUNT = 36;

/** One block. Positions are percentages of the stage; radius is in pixels. */
interface Mark { x: number; y: number; w: number; h: number; c: string; r?: number; turn?: number; o?: number }
interface Note { x: number; y: number; text: string; light?: boolean; big?: boolean }
interface Scene { mark: (i: number) => Mark; notes: Note[] }

const rand = (i: number, k = 1) => { const v = Math.sin(i * 91.7 * k + k * 13.1) * 43758.5453; return v - Math.floor(v); };
const hide = (x = 50, y = 50): Mark => ({ x, y, w: 0, h: 0, c: PALE, o: 0 });
const mixed = (i: number) => [RED, GOLD, BLUE][i % 3];
const dot = (x: number, y: number, c: string, s = 3.6): Mark => ({ x: x - s / 2, y: y - s * .66, w: s, h: s * 1.33, c, r: 99 });
const pick = (list: Mark[], i: number, x = 50, y = 50) => list[i] ?? hide(x, y);

// Two groups of points, used by the machine learning scenes.
const groupPoint = (i: number, tidy: boolean): [number, number, string] => {
  const right = i % 2;
  const a = rand(i, 2) * 6.28;
  const d = Math.sqrt(rand(i, 3));
  const pull = tidy ? 1 : 1.5;
  return [(right ? 68 : 31) + Math.cos(a) * d * 17 * pull, (right ? 36 : 64) + Math.sin(a) * d * 20 * pull, right ? BLUE : RED];
};

const dashboard: Mark[] = [
  { x: 6, y: 8, w: 88, h: 10, c: INK, r: 6 },
  { x: 6, y: 22, w: 27, h: 20, c: RED, r: 6 }, { x: 36.5, y: 22, w: 27, h: 20, c: GOLD, r: 6 }, { x: 67, y: 22, w: 27, h: 20, c: BLUE, r: 6 },
  { x: 6, y: 46, w: 56, h: 46, c: '#EEF1F7', r: 6 }, { x: 65, y: 46, w: 29, h: 46, c: '#EEF1F7', r: 6 },
  ...[14, 22, 19, 30, 26, 36, 33, 38].map((h, i) => ({ x: 10 + i * 6.2, y: 88 - h, w: 4.4, h, c: i === 7 ? RED : '#B9C0CE', r: 3 })),
  ...[22, 17, 13, 8].map((w, i) => ({ x: 68, y: 53 + i * 9, w, h: 5, c: i ? '#B9C0CE' : RED, r: 3 })),
];
const wireframe: Mark[] = [
  { x: 14, y: 6, w: 72, h: 88, c: '#fff', r: 12 }, { x: 14, y: 6, w: 72, h: 9, c: INK, r: 12 },
  dot(18, 10.5, RED, 2.2), dot(21.5, 10.5, GOLD, 2.2), dot(25, 10.5, BLUE, 2.2),
  { x: 19, y: 21, w: 34, h: 6, c: INK, r: 3 }, { x: 19, y: 30, w: 26, h: 3, c: PALE, r: 3 }, { x: 19, y: 35, w: 29, h: 3, c: PALE, r: 3 },
  { x: 19, y: 42, w: 16, h: 8, c: RED, r: 6 }, { x: 58, y: 21, w: 23, h: 29, c: GOLD, r: 8 },
  ...[0, 1, 2].flatMap(k => [
    { x: 19 + k * 21.3, y: 57, w: 19.5, h: 31, c: '#EEF1F7', r: 8 }, { x: 21 + k * 21.3, y: 60, w: 15.5, h: 12, c: [BLUE, RED, GOLD][k], r: 5 },
    { x: 21 + k * 21.3, y: 76, w: 13, h: 3, c: '#B9C0CE', r: 3 }, { x: 21 + k * 21.3, y: 81, w: 9, h: 3, c: PALE, r: 3 },
  ]),
];
const stage: Mark[] = [
  { x: 18, y: 6, w: 64, h: 50, c: INK, r: 8 }, { x: 24, y: 14, w: 30, h: 6, c: '#fff', r: 3 },
  ...[10, 16, 13, 24].map((h, i) => ({ x: 25 + i * 7, y: 50 - h, w: 5, h, c: i === 3 ? GOLD : BLUE, r: 3 })),
  { x: 58, y: 14, w: 18, h: 36, c: RED, r: 6 },
];
const chat: Mark[] = [
  { x: 27, y: 4, w: 46, h: 92, c: INK, r: 26 }, { x: 29, y: 8, w: 42, h: 84, c: '#fff', r: 20 }, { x: 33, y: 12, w: 20, h: 4, c: INK, r: 3 },
  { x: 45, y: 21, w: 23, h: 11, c: RED, r: 10 }, { x: 32, y: 36, w: 27, h: 8, c: PALE, r: 10 },
  { x: 32, y: 47, w: 34, h: 26, c: '#EEF1F7', r: 10 },
  ...[0, 1, 2].flatMap(k => [dot(36, 53 + k * 7, RED, 2.6), { x: 39.5, y: 51.4 + k * 7, w: [21, 16, 19][k], h: 3.2, c: '#B9C0CE', r: 3 }]),
  { x: 32, y: 80, w: 29, h: 7, c: PALE, r: 99 }, dot(65, 83.5, RED, 4.6),
];
const poster: Mark[] = [
  { x: 10, y: 5, w: 80, h: 90, c: '#fff', r: 4 }, { x: 10, y: 5, w: 80, h: 17, c: RED, r: 4 }, { x: 15, y: 10, w: 42, h: 6, c: '#fff', r: 3 },
  ...[0, 1, 2, 3, 4].map(k => ({ x: 15, y: 29 + k * 5.4, w: [21, 19, 22, 17, 20][k], h: 2.6, c: '#B9C0CE', r: 3 })),
  { x: 15, y: 60, w: 22, h: 28, c: GOLD, r: 6 }, { x: 41, y: 29, w: 44, h: 34, c: '#EEF1F7', r: 6 },
  ...[8, 13, 11, 18, 16, 23, 26].map((h, i) => ({ x: 45 + i * 5.4, y: 59 - h, w: 3.8, h, c: BLUE, r: 2 })),
  ...[0, 1, 2].map(k => ({ x: 41 + k * 15.3, y: 68, w: 13.4, h: 20, c: [BLUE, RED, INK][k], r: 6 })),
];

const trend = (i: number, noise: number): Mark => { const x = i / COUNT; return dot(11 + x * 78, 82 - x * 58 + (rand(i, 5) - .5) * noise, RED); };
const miniPhones: Mark[] = [0, 1, 2].flatMap(k => {
  const x = 5 + k * 32; const y = 22 - k * 7; const h = 56 + k * 14; const u = h / 70;
  return [
    { x, y, w: 26, h, c: INK, r: 16 }, { x: x + 1.5, y: y + 3, w: 23, h: h - 6, c: '#fff', r: 12 },
    { x: x + 4, y: y + 8 * u, w: 11, h: 3.5, c: k ? INK : PALE, r: 3 },
    { x: x + 10, y: y + 17 * u, w: 11.5, h: 8 * u, c: [PALE, GOLD, RED][k], r: 8 },
    { x: x + 4, y: y + 30 * u, w: 17, h: 17 * u, c: '#EEF1F7', r: 8 },
    { x: x + 6, y: y + 34 * u, w: k ? 12 : 8, h: 3, c: k === 2 ? BLUE : '#B9C0CE', r: 3 },
    { x: x + 6, y: y + 40 * u, w: k === 2 ? 9 : 5, h: 3, c: k === 2 ? BLUE : PALE, r: 3 },
    { x: x + 4, y: y + 54 * u, w: 17, h: 6 * u, c: k === 2 ? GOLD : PALE, r: 99 },
  ];
});

const scenes: Record<string, Scene[]> = {
  'data-science': [
    { mark: i => ({ x: 6 + (i % 6) * 15 + (rand(i) - .5) * 8, y: 8 + Math.floor(i / 6) * 14.5 + (rand(i, 2) - .5) * 9, w: 8 + rand(i, 3) * 7, h: 8, c: i % 7 === 3 ? 'transparent' : mixed(i * 5), r: 4, turn: (rand(i, 4) - .5) * 34 }), notes: [] },
    { mark: i => ({ x: 6 + (i % 6) * 14.8, y: 8 + Math.floor(i / 6) * 14.5, w: 13.6, h: 12, c: i < 6 ? INK : i % 6 === 0 ? '#C9CFDB' : PALE, r: 4 }), notes: [] },
    { mark: i => { const x = i / COUNT; return dot(11 + x * 78, 82 - x * 58 + (rand(i, 5) - .5) * 24, i === 30 ? GOLD : RED, i === 30 ? 6 : 3.6); }, notes: [{ x: 6, y: 5, text: 'What stands out?' }] },
    { mark: i => pick(dashboard, i, 34, 70), notes: [] },
    { mark: i => i === 0 ? { x: 1, y: 53, w: 98, h: 1.3, c: INK, r: 9, turn: -29 } : trend(i, 15), notes: [{ x: 6, y: 5, text: 'Does it hold up?' }] },
  ],
  'machine-learning': [
    { mark: i => { const [x, y, c] = groupPoint(i, true); return dot(x, y, c, 4.2); }, notes: [{ x: 7, y: 88, text: 'Group A' }, { x: 77, y: 6, text: 'Group B' }] },
    { mark: i => {
      const k = i % 3; const row = Math.floor(i / 3); const on = k === 1;
      if (row === 0) return { x: 5 + k * 31, y: on ? 12 : 18, w: 28, h: 64, c: on ? RED : '#fff', r: 12 };
      if (row === 1) return { x: 9 + k * 31, y: on ? 18 : 24, w: 20, h: 22, c: on ? GOLD : PALE, r: 8 };
      if (row < 6) return { x: 9 + k * 31, y: (on ? 38 : 44) + row * 5, w: [18, 13, 20, 11][row - 2], h: 2.8, c: on ? '#ffffff99' : PALE, r: 3 };
      return hide(19 + k * 31, 45);
    }, notes: [] },
    { mark: i => { if (i === 0) return { x: 49.4, y: -12, w: .9, h: 124, c: INK, r: 0, turn: -36 }; const [x, y, c] = groupPoint(i, true); return dot(x, y, c, 4.2); }, notes: [{ x: 7, y: 88, text: 'Group A' }, { x: 77, y: 6, text: 'Group B' }] },
    { mark: i => {
      const box = i < 15 ? 0 : i < 30 ? 3 : i < 33 ? 1 : 2; const n = box === 0 ? i : box === 3 ? i - 15 : (i - 30) % 3;
      return dot((box % 2 ? 57 : 16) + (n % 5) * 6.8, (box > 1 ? 63 : 24) + Math.floor(n / 5) * 10, box === 0 ? RED : box === 3 ? BLUE : GOLD, 4.6);
    }, notes: [{ x: 13, y: 9, text: 'Got it right' }, { x: 54, y: 9, text: 'Missed' }, { x: 13, y: 48, text: 'Missed' }, { x: 54, y: 48, text: 'Got it right' }] },
    { mark: i => {
      const table = Math.floor(i / 9); const seat = i % 9; const cx = table % 2 ? 71 : 29; const cy = table > 1 ? 73 : 28; const c = [RED, GOLD, BLUE, INK][table];
      if (seat === 0) return { x: cx - 8, y: cy - 10.6, w: 16, h: 21.2, c, r: 99 };
      const a = (seat / 8) * 6.283; return dot(cx + Math.cos(a) * 14, cy + Math.sin(a) * 18.6, c, 4);
    }, notes: [] },
  ],
  'product-development': [
    { mark: i => i < 24 ? { x: 4 + rand(i, 7) * 80, y: 4 + rand(i, 8) * 78, w: 12, h: 15, c: mixed(i), r: 3, turn: (rand(i, 9) - .5) * 40 } : hide(), notes: [] },
    { mark: i => i < 24 ? { x: 6 + (i % 3) * 31 + (Math.floor(i / 3) % 2) * 13.5, y: 17 + Math.floor(i / 6) * 19, w: 12, h: 15.5, c: mixed(i), r: 3, turn: (rand(i, 9) - .5) * 5 } : hide(), notes: [{ x: 6, y: 6, text: 'Confusing' }, { x: 37, y: 6, text: 'Too slow' }, { x: 68, y: 6, text: 'Nobody knows' }] },
    { mark: i => pick(wireframe, i), notes: [] },
    { mark: i => stage[i] ?? dot(12 + ((i - stage.length) % 10) * 8.4 + (Math.floor((i - stage.length) / 10) % 2) * 4, 68 + Math.floor((i - stage.length) / 10) * 10, mixed(i), 5.6), notes: [] },
    { mark: i => i < 3 ? dot(18 + (i === 1 ? 9 : 0), 24 + i * 26, mixed(i), 15) : i === 3 ? { x: 62, y: 22, w: 30, h: 56, c: INK, r: 14 }
      : i < 10 ? { x: 67 + ((i - 4) % 2) * 11, y: 30 + Math.floor((i - 4) / 2) * 13, w: 8.5, h: 8.5, c: GOLD, r: 4 } : i === 10 ? { x: 73, y: 68, w: 8, h: 10, c: '#fff', r: 4 }
        : i < 30 ? dot(38 + ((i - 11) % 7) * 3.2, [28, 50, 72][Math.floor((i - 11) / 7)] + (Math.floor((i - 11) / 7) - 1) * -((i - 11) % 7) * 2.4, '#B9C0CE', 1.5) : hide(50, 50),
      notes: [{ x: 11, y: 90, text: 'Your team' }, { x: 66, y: 86, text: 'Your client' }] },
  ],
  'foundations-ai': [
    { mark: i => { const row = Math.floor(i / 3); const y = 6 + row * 7.6; return i % 3 === 0 ? { x: 9, y, w: 4, h: 5, c: row < 3 ? RED : PALE, r: 3 } : i % 3 === 1 ? { x: 16, y, w: 46, h: 5, c: '#C9CFDB', r: 3 } : { x: 66, y, w: 25, h: 5, c: PALE, r: 3 }; }, notes: [] },
    { mark: i => {
      // Boxes come last so they sit above the ring of dots.
      if (i > 31) { const n = i - 32; return { x: [39, 73, 39, 5][n], y: [4, 41, 78, 41][n], w: 22, h: 18, c: [RED, GOLD, INK, BLUE][n], r: 14 }; }
      const a = (i / 32) * 6.283; return dot(50 + Math.cos(a) * 33, 50 + Math.sin(a) * 36, '#B9C0CE', 1.8);
    }, notes: [{ x: 50, y: 13, text: 'Goal', light: true, big: true }, { x: 84, y: 50, text: 'Decide', big: true }, { x: 50, y: 87, text: 'Use a tool', light: true, big: true }, { x: 16, y: 50, text: 'Check', big: true }] },
    { mark: i => pick(chat, i), notes: [] },
    { mark: i => pick(poster, i), notes: [] },
    { mark: i => pick(miniPhones, i), notes: [] },
  ],
};

// Rounded so the server and the browser write the same value.
const pct = (value: number) => `${Number(value.toFixed(2))}%`;

/** The same blocks rearrange themselves as a project moves from start to finish. */
export function TrackScene({ track, scene, className = '' }: { track: string; scene: number; className?: string }) {
  const { mark, notes } = scenes[track][scene];
  return (
    <div className={`${styles.stage} ${className}`} aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => {
        const m = mark(i);
        return (
          <span key={i} className={styles.mark} style={{
            left: pct(m.x), top: pct(m.y), width: pct(m.w), height: pct(m.h), borderRadius: m.r ?? 0, opacity: m.o ?? 1,
            backgroundColor: m.c, transform: `rotate(${(m.turn ?? 0).toFixed(1)}deg)`, transitionDelay: `${(i % 12) * 22}ms`, zIndex: i,
            outline: m.c === 'transparent' ? '2px dashed #B9C0CE' : '2px dashed transparent',
          }} />
        );
      })}
      {notes.map(note => (
        <span key={`${track}-${scene}-${note.text}-${note.x}`} data-note="" className={note.big ? styles.big : styles.note}
          style={{ left: `${note.x}%`, top: `${note.y}%`, color: note.light ? '#fff' : INK }}>{note.text}</span>
      ))}
    </div>
  );
}
