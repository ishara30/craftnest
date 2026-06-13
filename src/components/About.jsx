import React from "react";

const About = () => {
  return (
    <div className="about">

      {/* HERO SECTION */}

      <section className="about-hero">
        <div className="about-overlay"></div>

        <div className="about-hero-content">
          <h1>Our Creative Story</h1>
          <p>
            A space where imagination becomes handmade reality.
          </p>
        </div>
      </section>

      {/* STORY SECTION */}

      <section className="about-story">

        <div className="story-text">
          <h2>Who We Are</h2>

          <p>
            Craft Nest is a cozy creative studio where people come together
            to explore pottery, painting, jewelry making, textile art and more.
            We believe creativity is not a talent — it’s an experience.
          </p>

          <p>
            Our workshops are designed for beginners and creatives alike,
            giving you a peaceful escape from daily life into a world of colors,
            clay, threads and imagination.
          </p>
        </div>

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80"
            alt="studio"
          />
        </div>

      </section>

      {/* VALUES */}

      <section className="about-values">

        <h2>What We Believe</h2>

        <div className="value-cards">

          <div className="value-card">
            <h3>Creativity First</h3>
            <p>Every person has a unique creative spark waiting to be explored.</p>
          </div>

          <div className="value-card">
            <h3>Hands-On Learning</h3>
            <p>We believe the best way to learn is by creating with your hands.</p>
          </div>

          <div className="value-card">
            <h3>Peaceful Experience</h3>
            <p>Our studio is designed to feel calm, warm and inspiring.</p>
          </div>

        </div>

      </section>

      {/* TEAM / CTA */}

      <section className="about-cta">

        <h2>Come Create With Us</h2>

        <p>
          Join our workshops and experience the joy of handmade art.
        </p>

        <button>Book Your First Workshop</button>

      </section>

    </div>
  );
};

export default About;