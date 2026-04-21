import React from 'react';
import { useInView } from '../hooks/useInView';
import styles from './Research.module.css';

const researchItems = [
  {
    type: 'Project Research',
    title: 'Hybrid AI Framework with Machine Learning',
    desc: 'Investigated the combination of deterministic rule-based systems with unsupervised ML (K-Means clustering) for student risk detection and mentor matching. Explored how hybrid intelligence outperforms purely algorithmic or purely statistical approaches in education analytics.',
    topics: ['Hybrid AI', 'K-Means Clustering', 'Education Analytics', 'Risk Detection'],
    status: 'Completed',
    statusColor: '#16a34a',
    year: '2026',
  },
  {
    type: 'NLP Research',
    title: 'Attention Mechanism and Transformers',
    desc: 'Explored transformer-based architectures for true abstractive summarisation — generating novel sentences rather than extracting existing ones. Investigated coherence, factual accuracy, and citation strategies in models applied to PDFs and Word documents.',
    topics: ['Transformers', 'Abstractive NLP', 'Document AI', 'Coherence Modelling'],
    status: 'Completed',
    statusColor: '#16a34a',
    year: '2025–26',
  },
  {
    type: 'Quantum Computing',
    title: 'Hybrid Quantum–Classical Workflows: VQE & Real-world Applications',
    desc: 'Studied the Variational Quantum Eigensolver (VQE) and its applications in quantum chemistry and material discovery. Investigated how quantum-classical co-processing can accelerate ML training for power grid and battery optimisation problems.',
    topics: ['VQE', 'Quantum ML', 'HPC', 'Battery Discovery'],
    status: 'Ongoing exploration',
    statusColor: '#2563eb',
    year: '2025–26',
  }
];

const readingList = [

  'Generative AI - Exploring LLMs, AI agents, and building real-world AI applications.',
  'Prompt Engineering - Designing effective prompts for LLMs to improve accuracy and reasoning.',
  'Machine Learning Systems - Understanding model deployment, scaling, and production pipelines.',
  'Deep Learning - Studying neural networks, transformers, and modern architectures.',
  'Data Structures & Algorithms - Strengthening problem-solving and competitive programming skills.'
];

export default function Research() {
  const [hRef, hInView] = useInView();
  const [rRef, rInView] = useInView();

  return (
    <section id="research" className={styles.section}>
      <div className={styles.inner}>
        <div ref={hRef} className={`${styles.header} ${hInView ? styles.headerVisible : ''}`}>
          <p className={styles.eyebrow}>Intellectual work</p>
          <h2 className={styles.heading}>Research & Exploration</h2>
          <p className={styles.headingSub}>
            Investigations, applied research, and things I've gone deep on.
          </p>
        </div>

        <div className={styles.list}>
          {researchItems.map((item, i) => {
            const [ref, inView] = useInView();
            return (
              <div
                key={item.title}
                ref={ref}
                className={`${styles.item} ${inView ? styles.itemVisible : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={styles.itemLeft}>
                  <span className={styles.itemType}>{item.type}</span>
                  <span className={styles.itemYear}>{item.year}</span>
                  <span
                    className={styles.status}
                    style={{ color: item.statusColor, borderColor: item.statusColor + '30', background: item.statusColor + '10' }}
                  >
                    {item.status}
                  </span>
                </div>
                <div className={styles.itemRight}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDesc}>{item.desc}</p>
                  <div className={styles.topics}>
                    {item.topics.map(t => <span key={t} className={styles.topic}>{t}</span>)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reading list */}
        <div ref={rRef} className={`${styles.reading} ${rInView ? styles.readingVisible : ''}`}>
          <p className={styles.readingTitle}>Some personally Exciting Research Interests</p>
          <div className={styles.readingItems}>
            {readingList.map((r, i) => (
              <div key={r} className={styles.readingItem} style={{ transitionDelay: `${i * 0.07}s` }}>
                <span className={styles.readingNum}>0{i + 1}</span>
                <span className={styles.readingText}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
