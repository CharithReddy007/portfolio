import React, { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './Extra.module.css';

const achievements = [
  {title: 'Merit Scholarship 2024', org: 'Mahindra University', value: '₹1,00,000' },
  {title: 'Merit Scholarship 2025', org: 'Mahindra University', value: '₹1,00,000' },
  {title: '150+ Problems Solved', org: 'LeetCode & competitive platforms', value: '10+ contests' },
  {title: 'Quantum Computing Certificate', org: 'Qubitech — Wiser Program', value: 'Dec 2025' },
  {title: 'HePro AI Internship', org: 'ML Engineering Intern', value: 'Jan–Feb 2026' },
  {title: 'Technical Representative', org: 'Mahindra University Student Council', value: '2024–Present' },
];

const funFacts = [
  "I like trying new foods but still end up ordering the same thing.",
  "I start projects out of curiosity more than necessity.",
  "Most of my ideas feel genius at night and questionable the next morning.",
  "I’ve said “this should work” right before it didn’t — many times.",
  "I open LeetCode for 10 minutes and somehow stay there for 2 hours.",
  "I’ve debugged bugs that were just missing semicolons.",
];

const timeline = [
  { year: '2020', event: 'Completed 10th grade with 95% — realised I wanted to build things.' },
  { year: '2021', event: 'Chose science stream, fascinated by logic & systems. Intermediate — 94%.' },
  { year: '2023', event: 'Joined Mahindra University B.Tech AI.' },
  { year: '2024', event: 'Merit scholarship. Joined Enigma CS Club. Started competitive programming.' },
  { year: '2025', event: 'Built 4 projects. Completed Quantum Computing program. Second scholarship.' },
  { year: '2026', event: 'Interned at HePro AI. Building AI systems that actually help people.' },
];

export default function Extra() {
  const [activeFact, setActiveFact] = useState(0);

  const [hRef, hInView] = useInView();
  const [aRef, aInView] = useInView();
  const [tRef, tInView] = useInView();
  const [fRef, fInView] = useInView();

  // ✅ AUTO ROTATE FACTS
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFact(prev => (prev + 1) % funFacts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="extra" className={styles.section}>
      <div className={styles.inner}>
        <div ref={hRef} className={`${styles.header} ${hInView ? styles.headerVisible : ''}`}>
          <p className={styles.eyebrow}>The full picture</p>
          <h2 className={styles.heading}>More About Me</h2>
          <p className={styles.headingSub}>
            Achievements, origin story, and things that don't fit a résumé.
          </p>
        </div>

        {/* Top Grid */}
        <div className={styles.topGrid}>

          {/* Achievements */}
          <div ref={aRef} className={`${styles.achieveBlock} ${aInView ? styles.achieveVisible : ''}`}>
            <p className={styles.blockLabel}>Achievements & recognition</p>
            <div className={styles.achieveList}>
              {achievements.map((a, i) => (
                <div key={a.title} className={styles.achieveRow} style={{ transitionDelay: `${i * 0.07}s` }}>
                  <div className={styles.achieveText}>
                    <span className={styles.achieveTitle}>{a.title}</span>
                    <span className={styles.achieveOrg}>{a.org}</span>
                  </div>
                  <span className={styles.achieveVal}>{a.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fun Facts */}
          <div ref={fRef} className={`${styles.factsBlock} ${fInView ? styles.factsVisible : ''}`}>
            <p className={styles.blockLabel}>Random facts about me</p>

            <div className={styles.factDisplay}>
              {/* ✅ key added for animation */}
              <p key={activeFact} className={styles.factText}>
                "{funFacts[activeFact]}"
              </p>
            </div>

            <div className={styles.factDots}>
              {funFacts.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === activeFact ? styles.dotActive : ''}`}
                  onClick={() => setActiveFact(i)}
                  aria-label={`Fact ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div ref={tRef} className={`${styles.timelineBlock} ${tInView ? styles.tlVisible : ''}`}>
          <p className={styles.blockLabel}>Origin story</p>
          <div className={styles.tl}>
            {timeline.map((t, i) => (
              <div key={t.year} className={styles.tlRow} style={{ transitionDelay: `${i * 0.09}s` }}>
                <span className={styles.tlYear}>{t.year}</span>
                <div className={styles.tlDot} />
                <p className={styles.tlEvent}>{t.event}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}