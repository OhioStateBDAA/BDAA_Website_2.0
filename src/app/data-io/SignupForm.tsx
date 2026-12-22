'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import styles from './data-io.module.css';

const empty = { name: '', email: '', year: '', major: '', track: '', team: '', teammates: '', food: '' };
type Answers = typeof empty;
type Errors = Partial<Record<keyof Answers, string>>;

const steps = ['About you', 'Your team', 'Review'];
const isOsuEmail = (value: string) => /^[^\s@]+@(?:buckeyemail\.)?osu\.edu$/i.test(value.trim());

function check(step: number, a: Answers): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!a.name.trim()) errors.name = 'Enter your name.';
    if (!isOsuEmail(a.email)) errors.email = 'Enter your OSU email, like buckeye.1@osu.edu.';
    if (!a.year) errors.year = 'Choose your year.';
    if (!a.major.trim()) errors.major = 'Enter your major.';
  }
  if (step === 1) {
    if (!a.track) errors.track = 'Choose a track.';
    if (!a.team) errors.team = 'Choose one.';
    if (a.team === 'have') {
      const emails = a.teammates.split(/[\s,;]+/).filter(Boolean);
      if (!emails.length) errors.teammates = 'Add at least one teammate.';
      else if (emails.length > 3) errors.teammates = 'Teams have up to four people, so add three teammates at most.';
      else if (!emails.every(isOsuEmail)) errors.teammates = 'Use OSU emails, separated by commas.';
    }
  }
  return errors;
}

const noSubscribe = () => () => {};

/** Visitors see a short notice. The working prototype only opens with ?preview=1. */
export function SignupForm({ groupMe }: { groupMe: string }) {
  const preview = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).has('preview'), () => false);
  if (preview) return <PrototypeForm />;
  return (
    <div className={styles.closed}>
      <h2>Signups open soon</h2>
      <p>We’ll post the link in the GroupMe first.</p>
      <a href={groupMe} target="_blank" rel="noopener noreferrer">Join the GroupMe</a>
    </div>
  );
}

function PrototypeForm() {
  const [answers, setAnswers] = useState(empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (moved.current) heading.current?.focus(); }, [step, done]);
  useEffect(() => { form.current?.querySelector<HTMLElement>('[aria-invalid=true],[data-invalid=true]')?.focus(); }, [errors]);

  const set = (key: keyof Answers, value: string) => setAnswers(all => ({ ...all, [key]: value }));
  const go = (to: number) => { moved.current = true; setErrors({}); setStep(to); };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = check(step, answers);
    if (Object.keys(found).length) { setErrors(found); return; }
    if (step < 2) { go(step + 1); return; }
    // Prototype only. Real signups go through the Tally form embedded in page.tsx.
    moved.current = true;
    setDone(true);
  };

  const input = (key: keyof Answers, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={styles.question}>
      <label htmlFor={key}>{label}</label>
      <input id={key} value={answers[key]} onChange={event => set(key, event.target.value)}
        aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...props} />
      {errors[key] && <p id={`${key}-error`} className={styles.error}>{errors[key]}</p>}
    </div>
  );
  const choices = (key: keyof Answers, legend: string, options: [string, string, string][]) => (
    <fieldset className={styles.question} aria-describedby={errors[key] ? `${key}-error` : undefined}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        {options.map(([value, title, note]) => (
          <label key={value} className={styles.option}>
            <input type="radio" name={key} value={value} checked={answers[key] === value} data-invalid={!!errors[key]}
              onChange={() => set(key, value)} />
            <span><strong>{title}</strong>{note}</span>
          </label>
        ))}
      </div>
      {errors[key] && <p id={`${key}-error`} className={styles.error}>{errors[key]}</p>}
    </fieldset>
  );

  if (done) return (
    <section className={styles.form}>
      <h2 ref={heading} tabIndex={-1}>That&apos;s the whole signup</h2>
      <p>This is a prototype, so {answers.name.trim().split(' ')[0]} isn&apos;t registered and nothing was saved. In the real version, a confirmation email would go to {answers.email.trim()}.</p>
      <div className={styles.buttons}>
        <button type="button" onClick={() => { setAnswers(empty); setDone(false); go(0); }}>Try it again</button>
      </div>
    </section>
  );

  const review: [string, string][] = [
    ['Name', answers.name], ['Email', answers.email], ['Year', answers.year], ['Major', answers.major],
    ['Track', answers.track], ['Team', answers.team === 'have' ? answers.teammates : 'Match me with a team'],
    ['Dietary needs', answers.food || 'None'],
  ];

  return (
    <form ref={form} className={styles.form} onSubmit={submit} noValidate>
      <p className={styles.prototype}>Prototype for the E-Board. Nothing you enter is saved or sent.</p>
      <div className={styles.progress} aria-hidden="true">{steps.map((s, i) => <span key={s} data-on={i <= step} />)}</div>
      <p className={styles.count}>Step {step + 1} of {steps.length}</p>
      <h2 ref={heading} tabIndex={-1}>{steps[step]}</h2>
      {step === 0 && <>
        {input('name', 'Full name', { autoComplete: 'name' })}
        {input('email', 'OSU email', { type: 'email', autoComplete: 'email', placeholder: 'name.number@osu.edu' })}
        <div className={styles.question}>
          <label htmlFor="year">Year</label>
          <select id="year" value={answers.year} onChange={event => set('year', event.target.value)} aria-invalid={!!errors.year}
            aria-describedby={errors.year ? 'year-error' : undefined}>
            <option value="">Choose one</option>
            {['1st year', '2nd year', '3rd year', '4th year or more', 'Graduate student'].map(y => <option key={y}>{y}</option>)}
          </select>
          {errors.year && <p id="year-error" className={styles.error}>{errors.year}</p>}
        </div>
        {input('major', 'Major')}
      </>}
      {step === 1 && <>
        {choices('track', 'Which track?', [
          ['Beginner', 'Beginner', 'Explore, visualize and tell a story'],
          ['Advanced', 'Advanced', 'Modeling and deeper analysis'],
        ])}
        {choices('team', 'Do you have a team?', [
          ['have', 'I have teammates', 'Up to four people, including you'],
          ['need', 'Match me with a team', 'We will group you before the event'],
        ])}
        {answers.team === 'have' && input('teammates', 'Teammates’ OSU emails', { placeholder: 'name.1@osu.edu, name.2@osu.edu' })}
        {input('food', 'Dietary needs (optional)')}
      </>}
      {step === 2 && <dl className={styles.review}>{review.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      <div className={styles.buttons}>
        {step > 0 && <button type="button" className={styles.back} onClick={() => go(step - 1)}>Back</button>}
        <button type="submit">{step < 2 ? 'Continue' : 'Finish signup'}</button>
      </div>
    </form>
  );
}
