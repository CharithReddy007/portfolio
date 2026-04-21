import React from 'react';
import { useInView } from '../hooks/useInView';
import styles from './Interests.module.css';

const interests = [
  {
    title: 'Basketball',
    desc: 'Play regularly at university level. The sport has taught me teamwork, quick decision-making, and staying composed under pressure — skills that translate directly into engineering and problem-solving.',
  },
  {
  title: 'Binge Watching',
  desc: 'Enjoy watching well-written series and movies, especially in science fiction, mythological fantasy, and occasional rom-coms. It helps me appreciate storytelling, recognize patterns, and better understand human behavior.',
  },
  {
    title: 'Exploring New Foods',
    desc: 'Like trying out different cuisines and understanding cultural diversity through food. It’s a small way to stay curious and open to new experiences outside tech.',
  },
  {
    title: 'AI / ML Research',
    desc: 'Deeply interested in how models learn and generalize. Regularly explore topics like transformers, reinforcement learning, and generative AI to understand both theory and real-world applications.',
  },
  {
    title: 'Competitive Programming',
    desc: 'Solved 150+ problems across platforms like LeetCode and participated in multiple contests. Focus on writing efficient, optimal solutions under time constraints.',
  },
  {
    title: 'Technical Writing',
    desc: 'Working on explaining complex concepts in a simple and structured way. I document projects and learnings to improve clarity of thought and communication.',
  },
];

const nowPlaying = [
  { label: 'Currently building', value: 'A restaurant reservation system with real-time availability and booking flow.' },
  { label: 'Currently exploring', value: 'Agentic AI systems and the role of autonomous agents in real-world applications.' },
  { label: 'Currently watching', value: 'The Rookie (Netflix series).' },
  { label: 'Currently learning', value: 'Advanced data structures and system design fundamentals.' },
];

function InterestCard({ item, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`${styles.card} ${inView ? styles.visible : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.09}s` }}
    >
      <span className={styles.emoji}>{item.emoji}</span>
      <h3 className={styles.cardTitle}>{item.title}</h3>
      <p className={styles.cardDesc}>{item.desc}</p>
    </div>
  );
}

export default function Interests() {
  const [hRef, hInView] = useInView();
  const [nRef, nInView] = useInView();

  return (
    <section id="interests" className={styles.section}>
      <div className={styles.inner}>
        <div ref={hRef} className={`${styles.header} ${hInView ? styles.headerVisible : ''}`}>
          <p className={styles.eyebrow}>What drives me</p>
          <h2 className={styles.heading}>Interests</h2>
          <p className={styles.headingSub}>
            Beyond the résumé — the things I genuinely care about.
          </p>
        </div>

        <div className={styles.grid}>
          {interests.map((item, i) => (
            <InterestCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Now Playing strip */}
        <div ref={nRef} className={`${styles.now} ${nInView ? styles.nowVisible : ''}`}>
          <p className={styles.nowTitle}>Right now</p>
          <div className={styles.nowGrid}>
            {nowPlaying.map(n => (
              <div key={n.label} className={styles.nowItem}>
                <span className={styles.nowLabel}>{n.label}</span>
                <span className={styles.nowValue}>{n.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
