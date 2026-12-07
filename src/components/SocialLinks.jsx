import { Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import LinkedInIcon from './LinkedInIcon.jsx';
import GitHubIcon from './GitHubIcon.jsx';
import styles from './SocialLinks.module.css';

// Only links that are actually set in profile are rendered.
const links = [
  profile.github && {
    href: profile.github,
    label: 'GitHub',
    icon: <GitHubIcon size={18} />,
    external: true,
  },
  profile.linkedin && {
    href: profile.linkedin,
    label: 'LinkedIn',
    icon: <LinkedInIcon size={17} />,
    external: true,
  },
  profile.email && {
    href: `mailto:${profile.email}`,
    label: 'Email',
    icon: <Mail size={18} />,
  },
].filter(Boolean);

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {links.map(({ href, label, icon, external }) => (
        <li key={label}>
          <a
            href={href}
            className={styles.link}
            aria-label={label}
            title={label}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
