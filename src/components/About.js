import React from 'react';
import { useInView } from '../hooks/useInView';
import styles from './About.module.css';

const facts = [
  { icon: '🎓', label: 'University', value: 'Mahindra University, Hyderabad' },
  { icon: '📍', label: 'Location', value: 'Hyderabad, Telangana, India' },
  { icon: '📧', label: 'Email', value: 'charithleburu007@gmail.com', href: 'mailto:charithleburu007@gmail.com' },
  { icon: '🏀', label: 'Sport', value: 'Basketball' },
  { icon: '⚡', label: 'Interests', value: 'AI/ML Research, Coding' },
  { icon: '🎖️', label: 'Leadership Role', value: 'Student Council – Technical Representative' },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={`${styles.inner} ${inView ? styles.visible : ''}`}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>About me</p>
          <h2 className={styles.heading}>
            Building at the edge of<br />
            <em>intelligence & code.</em>
          </h2>
          <p className={styles.bio}>
            I'm Charith — a Third-year AI student at Mahindra University with a
            deep curiosity for how machines learn and reason. My work sits at the
            intersection of machine learning, natural language processing, and
            practical software engineering.
          </p>
          <p className={styles.bio}>
            I've worked on everything from K-Means clustering systems for student
            analytics to transformer-based abstractive summarisers. I care about
            building things that are both technically rigorous and genuinely useful.
            Outside of AI, I'm a basketball player, a competitive programmer,
            and an occasional game dev tinkerer.
          </p>
          <div className={styles.links}>
            <a href="https://github.com/CharithReddy007" target="_blank" rel="noreferrer" className={styles.extLink}>
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/charith-reddy-b48171279/" target="_blank" rel="noreferrer" className={styles.extLink}>
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className={styles.right}>
          {/* ✅ replaced avatar block */}
          <img 
            src={require('../photo.png')} 
            className={styles.avatar} 
            alt="Charith" 
          />

          <div className={styles.factsGrid}>
            {facts.map(f => (
              <div key={f.label} className={styles.factCard}>
                <span className={styles.factIcon}>{f.icon}</span>
                <div>
                  <div className={styles.factLabel}>{f.label}</div>
                  {f.href
                    ? <a href={f.href} className={styles.factValue} style={{ color: 'var(--accent)' }}>{f.value}</a>
                    : <div className={styles.factValue}>{f.value}</div>
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}