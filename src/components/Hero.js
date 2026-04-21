import React, { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

const roles = ['AI Engineer', 'ML Developer', 'Problem Solver', 'Quick Learner', 'Great Leader'];

/* ── Neural graph canvas ── */
function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W * window.devicePixelRatio;
    canvas.height = H * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Create nodes
    const NODE_COUNT = 28;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.5 + 1.2,
      // label some nodes with AI-related terms
      label: i < 8 ? ['ML', 'NLP', 'K-Means', 'AI', 'Python', 'DSA', 'Neural', 'Graph'][i] : null,
    }));

    const LINK_DIST = 130;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(26,26,24,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(26,26,24,0.35)';
        ctx.fill();

        if (n.label) {
          ctx.font = '9px "DM Sans", system-ui, sans-serif';
          ctx.fillStyle = 'rgba(26,26,24,0.28)';
          ctx.fillText(n.label, n.x + n.r + 4, n.y + 3);
        }
      });

      // Update positions
      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} className={styles.neuralCanvas} />;
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % roles.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Left — content */}
      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for internships & Full-Time roles
        </div>

        <h1 className={styles.name}>
          <span className={styles.nameFirst}>Charith Reddy</span>
          <span className={styles.nameLast}>Leburu</span>
        </h1>

        <p className={styles.role}>
          <span className={`${styles.roleWord} ${fade ? styles.roleIn : styles.roleOut}`}>
            {roles[roleIdx]}
          </span>
          {' '}
          <span className={styles.roleSuffix}>at the frontier of AI & software.</span>
        </p>

        <p className={styles.sub}>
          B.Tech Artificial Intelligence student at Mahindra University, Hyderabad.
          Building intelligent systems that actually work — from NLP pipelines
          to mentoring analytics to full-stack apps.
        </p>

        <div className={styles.ctas}>
          <a href="#projects" className={styles.btnPrimary}>View my work</a>
          <a href="#contact" className={styles.btnSecondary}>Get in touch</a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>9.28</span>
            <span className={styles.statLabel}>CGPA</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>150+</span>
            <span className={styles.statLabel}>LeetCode Problems solved</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>10+</span>
            <span className={styles.statLabel}>Projects</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>2×</span>
            <span className={styles.statLabel}>Merit scholar</span>
          </div>
        </div>
      </div>

      {/* Right — animated neural graph */}
      <div className={styles.canvasWrap} aria-hidden="true">
        <NeuralCanvas />
        {/* floating label chips */}
        <div className={styles.floatChip} style={{ top: '22%', left: '18%', animationDelay: '0s' }}>Machine Learning</div>
        <div className={styles.floatChip} style={{ top: '55%', left: '55%', animationDelay: '0.6s' }}>NLP</div>
        <div className={styles.floatChip} style={{ top: '72%', left: '20%', animationDelay: '1.2s' }}>Python</div>
        <div className={styles.floatChip} style={{ top: '35%', left: '62%', animationDelay: '0.3s' }}>K-Means</div>
        <div className={styles.floatChip} style={{ top: '14%', left: '58%', animationDelay: '0.9s' }}>Deep Learning</div>
      </div>

      {/* Decorative vertical grid lines */}
      <div className={styles.gridLines} aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={styles.gridLine} style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </section>
  );
}
