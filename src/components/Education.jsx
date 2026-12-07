import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio.js';
import Section from './Section.jsx';
import styles from './Education.module.css';

export default function Education() {
  return (
    <Section id="education" index="05" title="Education">
      <div className={styles.list}>
        {education.map((edu) => (
          <article key={edu.degree} className={styles.card}>
            <span className={styles.icon} aria-hidden="true">
              <GraduationCap size={22} />
            </span>
            <div className={styles.body}>
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.institution}>{edu.institution}</p>
            </div>
            <div className={styles.meta}>
              <span className={styles.period}>{edu.period}</span>
              {edu.score && <span className={styles.score}>{edu.score}</span>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
