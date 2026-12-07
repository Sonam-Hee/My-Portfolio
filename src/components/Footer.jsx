import { profile } from '../data/portfolio.js';
import SocialLinks from './SocialLinks.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
