import React from 'react';
import { useInView } from '../hooks/useInView';
import { experience } from '../data';
import styles from './Experience.module.css';

const typeLabel = { work: 'Work', training: 'Training', education: 'Education' };
const typeColor = { work: '#2563eb', training: '#9333ea', education: '#0d9488' };

function TimelineItem({ item, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`${styles.item} ${inView ? styles.itemVisible : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className={styles.itemLeft}>
        <span
          className={styles.typeTag}
          style={{ color: typeColor[item.type], borderColor: typeColor[item.type] + '30', background: typeColor[item.type] + '10' }}
        >
          {typeLabel[item.type]}
        </span>
        <p className={styles.period}>{item.period}</p>
        {item.badge && <span className={styles.badge}>{item.badge}</span>}
      </div>
      <div className={styles.connector}>
        <div className={styles.dot} style={{ background: typeColor[item.type] }} />
        <div className={styles.line} />
      </div>
      <div className={styles.itemRight}>
        <h3 className={styles.role}>{item.role}</h3>
        <p className={styles.org}>{item.org}</p>
        <ul className={styles.points}>
          {item.points.map((pt, i) => (
            <li key={i} className={styles.point}>{pt}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className={styles.exp}>
      <div className={styles.inner}>
        <div ref={ref} className={`${styles.header} ${inView ? styles.headerVisible : ''}`}>
          <p className={styles.eyebrow}>Background</p>
          <h2 className={styles.heading}>Experience & Education</h2>
        </div>
        <div className={styles.timeline}>
          {experience.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
