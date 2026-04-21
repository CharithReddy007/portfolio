import React from 'react';
import { useInView } from '../hooks/useInView';
import { skills } from '../data';
import styles from './Skills.module.css';

function SkillBar({ name, level, visible, delay }) {
  return (
    <div className={styles.skillRow}>
      <div className={styles.skillMeta}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillPct}>{level}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{
            width: visible ? `${level}%` : '0%',
            transitionDelay: delay,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.inner} ref={ref}>
        <div className={`${styles.header} ${inView ? styles.visible : ''}`}>
          <p className={styles.eyebrow}>Technical stack</p>
          <h2 className={styles.heading}>Skills</h2>
        </div>
        <div className={`${styles.grid} ${inView ? styles.visible : ''}`}>
          {skills.map((group, gi) => (
            <div key={group.category} className={styles.group} style={{ transitionDelay: `${gi * 0.12}s` }}>
              <h3 className={styles.groupTitle}>{group.category}</h3>
              <div className={styles.bars}>
                {group.items.map((item, ii) => (
                  <SkillBar
                    key={item.name}
                    name={item.name}
                    level={item.level}
                    visible={inView}
                    delay={`${gi * 0.12 + ii * 0.07}s`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tool chips */}
        <div className={`${styles.tools} ${inView ? styles.visible : ''}`} style={{ transitionDelay: '0.4s' }}>
          <p className={styles.toolsLabel}>Also comfortable with</p>
          <div className={styles.chips}>
            {['Git', 'Google Colab', 'VS Code', 'HTML/CSS', 'SQL', 'NumPy', 'Matplotlib', 'Quantum Computing basics'].map(t => (
              <span key={t} className={styles.chip}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}