import { ArrowRight, MapPin } from 'lucide-react';
import { profile, experience } from '../data/portfolio.js';
import SocialLinks from './SocialLinks.jsx';
import ResumeActions from './ResumeActions.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const current = experience[0];

  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <p className={styles.location}>
            <MapPin size={15} aria-hidden="true" />
            {profile.location}
          </p>
          <h1 className={styles.name}>
            {profile.name}
            <span className={styles.title}>{profile.title}</span>
          </h1>
          <p className={styles.intro}>{profile.intro}</p>

          <div className={styles.actions}>
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={17} aria-hidden="true" />
            </a>
            <ResumeActions />
          </div>

          <SocialLinks className={styles.social} />
        </div>

        <div className={styles.visual}>
          <div className={styles.photoFrame}>
            <img
              src={profile.photo}
              srcSet={`${profile.photoSmall} 480w, ${profile.photo} 600w`}
              sizes="(max-width: 900px) 320px, 380px"
              width="600"
              height="750"
              alt={`Portrait of ${profile.name}`}
              className={styles.photo}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            <div>
              <p className={styles.badgeRole}>{current.role}</p>
              <p className={styles.badgeCompany}>
                {current.company.replace(' Pvt. Ltd.', '')} · since{' '}
                {current.period.split('–')[0].trim()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
