import React from 'react';
import StatsList from '../statlist/Statlist';
import './HeroSection.css';
import heroImage from './image.webp';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <h1>
          All banks are <br />
          worried about <br />
          fintech ind.
        </h1>
        <p className="hero-subtext">
          We help you get paid any way you want, with the least amount of hassle.
          It’s just one of the reasons we are the most trusted name.
        </p>
        <div className="hero-input">
          <input type="email" placeholder="Business email" />
          <button>Get started</button>
        </div>
        <StatsList />
      </div>
      <div className="hero-right">
        <img src={heroImage}alt="Smiling woman wearing Fintech t-shirt" />
      </div>
    </section>
  );
};

export default HeroSection;

