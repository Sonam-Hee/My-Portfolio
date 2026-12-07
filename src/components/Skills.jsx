import { Code, Database, LayoutDashboard, Server, Sparkles, Wrench } from 'lucide-react';
import { skills } from '../data/portfolio.js';
import Section from './Section.jsx';
import styles from './Skills.module.css';

const icons = {
  server: Server,
  database: Database,
  layout: LayoutDashboard,
  code: Code,
  wrench: Wrench,
  sparkles: Sparkles,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      title="Technical skills"
      subtitle="The languages, frameworks, and tools I use to design, build, and ship web platforms."
      muted
    >
      <div className={styles.grid}>
        {skills.map(({ category, icon, items }) => {
          const Icon = icons[icon] ?? Code;
          return (
            <article key={category} className={styles.card}>
              <h3 className={styles.heading}>
                <span className={styles.icon}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                {category}
              </h3>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
