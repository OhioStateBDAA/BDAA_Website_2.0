'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, Bot, ChevronRight, Pause, Play, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { socialLinks } from '@/data/socialLinks';
import type { createMascotScene } from './mascotScene';
import styles from './MascotGuide.module.css';

const highlights = [
  {
    tag: '01 / THE HACKATHON',
    title: 'Data I/O',
    heading: 'Hackathons',
    description: 'Collaborate on real-world data challenges and build innovative solutions over intensive weekends. Work with teammates to solve problems using analytics tools and present your findings to judges.',
    image: '/img/events/dataio.JPG',
    alt: 'BDAA Data I/O hackathon',
    link: '/data-io',
    action: 'See Data I/O',
    cue: 'About Data I/O',
  },
  {
    tag: '02 / PROJECTS',
    title: 'Project series',
    heading: 'Project series',
    description: 'Hands-on workshops where you build portfolio projects using real datasets. Develop practical skills in Python, R, SQL, and visualization tools while creating work to showcase to potential employers.',
    image: '/img/events/gala.JPG',
    alt: 'BDAA project presentations at the research gala',
    link: '/projects',
    action: 'Explore the tracks',
    cue: 'Browse projects',
  },
  {
    tag: '03 / STAY IN TOUCH',
    title: 'The community',
    heading: 'Join our community',
    description: 'Our platforms are safe spaces to exchange ideas, interesting topics, events, useful resources, and opportunities for personal and professional development for everyone.',
    image: '/img/community/IceCreamSocial.jpeg',
    alt: 'BDAA members at an ice cream social',
    link: socialLinks.groupMe,
    action: 'Join the GroupMe',
    cue: 'Stay in touch',
  },
];

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function subscribePreference(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('bdaa-guide-preference', callback);
  return () => { window.removeEventListener('storage', callback); window.removeEventListener('bdaa-guide-preference', callback); };
}
function usePreference(key: string) {
  const value = useSyncExternalStore(subscribePreference, () => {
    try { return localStorage.getItem(key) === 'true'; } catch { return false; }
  }, () => false);
  const setValue = (next: boolean) => {
    try { localStorage.setItem(key, String(next)); } catch { /* Storage can be unavailable in private contexts. */ }
    window.dispatchEvent(new Event('bdaa-guide-preference'));
  };
  return [value, setValue] as const;
}

export function MascotGuide() {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia('(prefers-reduced-motion: reduce)').matches, () => true);
  const [hidden, setHidden] = usePreference('bdaa-guide-hidden');
  const [paused, setPaused] = usePreference('bdaa-guide-paused');
  const [open, setOpen] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(0);
  const host = useRef<HTMLSpanElement>(null);
  const guide = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, direction: 1 });
  const launcher = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scene = useRef<Awaited<ReturnType<typeof createMascotScene>> | null>(null);
  const titleId = useId();
  const still = reducedMotion || paused;
  const highlight = highlights[selected];

  useEffect(() => {
    const element = host.current;
    if (!element || hidden) return;
    let cancelled = false;
    let instance: Awaited<ReturnType<typeof createMascotScene>> | undefined;
    // Keep the 3D engine out of the page's initial bundle.
    import('./mascotScene').then(module => module.createMascotScene(element, value => { if (!cancelled) setReady(value); })).then(value => {
      instance = value;
      if (cancelled) { value.dispose(); return; }
      scene.current = value;
      setReady(true);
    }).catch(() => { /* The accessible robot icon remains available without WebGL. */ });
    return () => { cancelled = true; instance?.dispose(); scene.current = null; };
  }, [hidden]);

  useEffect(() => {
    if (hidden || !ready) return;
    if (still || engaged || open) {
      scene.current?.setMotion(engaged && !still && !open ? 'Wave' : 'Idle', 0, 1, !still && !open);
      return;
    }
    // Walk back and forth along the runway, waving at each end.
    const element = guide.current;
    const lane = element?.closest<HTMLElement>('[data-mascot-lane]');
    if (!element || !lane) return;
    const speed = 70;
    const walker = position.current;
    let frame = 0;
    let previous = 0;
    let rest = 0;
    const walk = () => scene.current?.setMotion('Run', speed, walker.direction);
    const step = (time: number) => {
      const seconds = previous ? Math.min((time - previous) / 1000, .05) : 0;
      previous = time;
      if (rest > 0) {
        rest -= seconds;
        if (rest <= 0) walk();
      } else {
        const end = Math.max(0, lane.clientWidth - element.offsetWidth - 40);
        walker.x = Math.max(0, Math.min(end, walker.x + walker.direction * speed * seconds));
        element.style.transform = `translateX(${walker.x}px)`;
        if ((walker.direction > 0 && walker.x >= end) || (walker.direction < 0 && walker.x <= 0)) {
          walker.direction *= -1;
          rest = 2.4;
          scene.current?.setMotion('Wave');
        }
      }
      frame = requestAnimationFrame(step);
    };
    // Only walk while the runway is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) { if (rest <= 0) walk(); frame = requestAnimationFrame(step); }
    });
    observer.observe(lane);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [hidden, still, engaged, open, ready]);

  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    const trigger = launcher.current;
    panel.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { panel.close(); document.body.style.overflow = previous; trigger?.focus(); };
  }, [open]);

  const close = () => { setOpen(false); setEngaged(false); };
  return (
    <>
      {hidden ? (
        <button className={styles.restore} onClick={() => { setReady(false); setHidden(false); }} aria-label="Show BDAA mascot guide"><Bot size={18} /> Show guide</button>
      ) : (
        <div ref={guide} className={styles.dockedGuide}>
          <button ref={launcher} className={styles.launcher} aria-label="Explore BDAA with our mascot" aria-haspopup="dialog"
            onClick={() => { setOpen(true); }}
            onPointerEnter={() => { setEngaged(true); }}
            onPointerLeave={() => setEngaged(false)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) { setEngaged(true); } }}
            onBlur={() => setEngaged(false)}>
            <span className={styles.cue}><span className={styles.dot} />{highlight.cue}<ArrowUpRight size={13} /></span>
            <span ref={host} className={styles.model} data-ready={ready}>
              <Bot className={styles.fallback} size={66} aria-hidden="true" />
            </span>
            <span className={styles.shadow} />
            <span className={styles.caption}>BDAA GUIDE <ChevronRight size={10} /></span>
          </button>
        </div>
      )}
      <dialog ref={dialog} className={styles.panel} aria-labelledby={titleId}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
        }}>
        <div className={styles.panelTop}><span><Bot size={18} /> MORE ABOUT BDAA</span><button onClick={close} aria-label="Close BDAA guide"><X size={20} /></button></div>
        <div className={styles.featureImage}><Image src={highlight.image} alt={highlight.alt} fill sizes="440px" /><span>{highlight.tag}</span></div>
        <div className={styles.content}>
          <div className={styles.tabs} aria-label="BDAA highlights">{highlights.map((item, index) => <button key={item.title} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.title}</button>)}</div>
          <h2 id={titleId}>{highlight.heading}</h2>
          <p>{highlight.description}</p>
          <Link className={styles.cta} href={highlight.link} onClick={close}>{highlight.action}<ArrowUpRight size={18} /></Link>
        </div>
        <div className={styles.settings}>
          <button disabled={reducedMotion} onClick={() => setPaused(!paused)}>{still ? <Play size={14} /> : <Pause size={14} />}{reducedMotion ? 'Reduced motion on' : paused ? 'Resume movement' : 'Pause movement'}</button>
          <button onClick={() => { close(); setHidden(true); }}>Hide guide</button>
        </div>
      </dialog>
    </>
  );
}
