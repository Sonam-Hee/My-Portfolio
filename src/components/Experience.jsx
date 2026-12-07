import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio.js';
import Section from './Section.jsx';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Section id="experience" index="03" title="Work experience">
      <ol className={styles.timeline}>
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className={styles.item}>
            <span className={styles.marker} aria-hidden="true">
              <Briefcase size={16} />
            </span>
            <article className={styles.card}>
              <header className={styles.header}>
                <div>
                  <h3 className={styles.role}>{job.role}</h3>
                  <p className={styles.company}>
                    {job.company}
                    {job.location && <span> · {job.location}</span>}
                  </p>
                </div>
                <span className={styles.period}>{job.period}</span>
              </header>
              <ul className={styles.points}>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
