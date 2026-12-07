import { Download, Eye } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import styles from './ResumeActions.module.css';

/**
 * Split button for the resume:
 *  - "View Resume" opens the PDF in a new tab (browser's PDF viewer)
 *  - "PDF" downloads the file directly
 */
export default function ResumeActions() {
  return (
    <div className={styles.group} role="group" aria-label="Resume">
      <a
        href={profile.resume}
        className={styles.part}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Eye size={17} aria-hidden="true" /> View Resume
      </a>
      <a
        href={profile.resume}
        className={`${styles.part} ${styles.download}`}
        download={profile.resumeFileName}
        aria-label="Download resume (PDF)"
        title="Download resume (PDF)"
      >
        <Download size={17} aria-hidden="true" /> PDF
      </a>
    </div>
  );
}
