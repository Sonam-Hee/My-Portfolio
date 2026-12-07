import useReveal from '../hooks/useReveal.js';
import styles from './Section.module.css';

export default function Section({ id, index, title, subtitle, children, muted = false }) {
  const ref = useReveal();

  return (
    <section id={id} className={`${styles.section} ${muted ? styles.muted : ''}`}>
      <div ref={ref} className="container reveal">
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            {index} <span aria-hidden="true">/</span> {id}
          </span>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
