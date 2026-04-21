import React, { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'More', href: '#interests' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo}>
        <span className={styles.logoInitials}>CRL</span>
        <span className={styles.logoDot} />
      </a>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.label}>
            <a
              href={l.href}
              className={`${styles.link} ${active === l.href ? styles.linkActive : ''}`}
              onClick={() => setActive(l.href)}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="https://github.com/CharithReddy007"
        target="_blank"
        rel="noreferrer"
        className={styles.cta}
      >
        GitHub ↗
      </a>
    </nav>
  );
}
