import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import Section from './Section.jsx';
import LinkedInIcon from './LinkedInIcon.jsx';
import GitHubIcon from './GitHubIcon.jsx';
import ResumeActions from './ResumeActions.jsx';
import styles from './Contact.module.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact" index="06" title="Let’s work together" muted>
      <div className={styles.panel}>
        <div className={styles.intro}>
          <p>
            I’m open to new opportunities and conversations about backend and full stack
            development. Whether you have a role, a project, or just want to connect, my inbox
            is open.
          </p>
          <div className={styles.actions}>
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail size={17} aria-hidden="true" /> Say hello
            </a>
            <ResumeActions />
          </div>
        </div>

        <ul className={styles.channels}>
          <li className={styles.channel}>
            <span className={styles.icon}>
              <Mail size={18} aria-hidden="true" />
            </span>
            <div className={styles.channelText}>
              <span className={styles.label}>Email</span>
              <a href={`mailto:${profile.email}`} className={styles.value}>
                {profile.email}
              </a>
            </div>
            <button
              type="button"
              className={styles.copy}
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              title={copied ? 'Copied!' : 'Copy'}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </li>

          {profile.linkedin && (
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.channel} ${styles.channelLink}`}
              >
                <span className={styles.icon}>
                  <LinkedInIcon size={17} />
                </span>
                <span className={styles.channelText}>
                  <span className={styles.label}>LinkedIn</span>
                  <span className={styles.value}>
                    {profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                  </span>
                </span>
                <ArrowUpRight size={18} className={styles.arrow} aria-hidden="true" />
              </a>
            </li>
          )}

          {profile.github && (
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.channel} ${styles.channelLink}`}
              >
                <span className={styles.icon}>
                  <GitHubIcon size={17} />
                </span>
                <span className={styles.channelText}>
                  <span className={styles.label}>GitHub</span>
                  <span className={styles.value}>
                    {profile.github.replace(/^https?:\/\/(www\.)?/, '')}
                  </span>
                </span>
                <ArrowUpRight size={18} className={styles.arrow} aria-hidden="true" />
              </a>
            </li>
          )}
        </ul>
      </div>
    </Section>
  );
}
