import { about } from '../data/portfolio.js';
import Section from './Section.jsx';
import styles from './About.module.css';

export default function About() {
  return (
    <Section id="about" index="01" title="About me">
      <div className={styles.grid}>
        <div className={styles.text}>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <div className={styles.side}>
          <ul className={styles.stats}>
            {about.highlights.map(({ value, label }) => (
              <li key={label} className={styles.stat}>
                <span className={styles.value}>{value}</span>
                <span className={styles.label}>{label}</span>
              </li>
            ))}
          </ul>

          <div className={styles.interests}>
            <h3>What I focus on</h3>
            <ul>
              {about.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
