'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './data-io.module.css';

// The seven categories on the 2026 judging rubric, five points each.
const categories = ['Data exploration', 'Analysis', 'Insight and impact', 'Visuals and story', 'Technical work', 'Creativity', 'Presentation'];

export function Scoring() {
  const [scores, setScores] = useState([3, 3, 3, 3, 3, 3, 3]);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSeen(true); }, { threshold: .3 });
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  const total = scores.reduce((a, b) => a + b, 0);
  return (
    <div ref={box} className={styles.scoring} data-seen={seen}>
      <div>
        <h3>How projects are judged</h3>
        <p>Judges score seven categories, up to five points each. Select the blocks to try the scorecard.</p>
        <p className={styles.total} aria-live="polite"><strong>{total}</strong> out of 35</p>
      </div>
      <div className={styles.meters}>
        {categories.map((name, row) => (
          <div key={name} role="radiogroup" aria-label={name}>
            <span>{name}</span>
            <div>
              {[1, 2, 3, 4, 5].map(value => (
                <button key={value} type="button" role="radio" aria-checked={scores[row] === value} aria-label={`${value} out of 5`}
                  data-on={value <= scores[row]} style={{ transitionDelay: seen ? `${row * 40 + value * 30}ms` : undefined }}
                  onClick={() => setScores(all => all.map((score, i) => i === row ? value : score))} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
