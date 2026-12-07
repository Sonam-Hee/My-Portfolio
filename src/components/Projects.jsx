import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import Section from './Section.jsx';
import GitHubIcon from './GitHubIcon.jsx';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      title="Projects"
      subtitle="Platforms I’ve built and contributed to across hospitality, e-commerce, and education."
      muted
    >
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <article key={project.name} className={styles.card}>
            <div className={styles.top}>
              <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.period}>{project.period}</span>
            </div>

            <h3 className={styles.name}>
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.nameLink}
                >
                  {project.name}
                  <ArrowUpRight size={18} className={styles.nameIcon} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                project.name
              )}
            </h3>
            <p className={styles.tagline}>{project.tagline}</p>

            <ul className={styles.points}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className={styles.tech} aria-label="Technologies used">
              {project.tech.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>

            {(project.github || project.live) && (
              <div className={styles.links}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                  >
                    <GitHubIcon size={15} /> Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} (opens in a new tab)`}
                  >
                    Visit site <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
