import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMail } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  return (
    <main className="home-content">
      <section className="home-copy" aria-label="Introduction">
        <p className="home-eyebrow"><span aria-hidden="true" /> Digital Design Engineer</p>
        <h1 className="name">
          Hi, I'm <strong>Rakuraman</strong>
        </h1>
        <p className="home-summary">
          I build thoughtful digital experiences and hardware–software solutions,
          combining engineering precision with clean, intentional design.
        </p>

        <div className="home-actions">
          <Link className="home-button home-button-primary" to="/project">
            View my work <FiArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="home-button home-button-secondary" to="/contact">
            <FiMail aria-hidden="true" /> Let's talk
          </Link>
        </div>

        <div className="home-availability">
          <span className="availability-dot" />
          <span>Open to internships and collaborations</span>
        </div>
      </section>

      <section className="home-profile" aria-label="Rakuraman profile">
        <div className="profile-glow" />
        <div className="profile-frame">
          <img src={require('./raku pro pic 2.png')} alt="Rakuraman" />
        </div>
        <div className="skill-badge skill-badge-top">React</div>
        <div className="skill-badge skill-badge-bottom">Engineering</div>
      </section>
    </main>
  );
};

export default Home;