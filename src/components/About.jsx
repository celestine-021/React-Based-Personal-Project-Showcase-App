import React from 'react';

/**
 * About Component
 *
 * Description: Displays information about the blog including an image and description
 * Props:
 *   - about (string): The description text of the blog
 *   - image (string): URL of the blog logo image (defaults to placeholder)
 * Connected to: App.jsx (parent component)
 * Functionality: Renders an <aside> element with an image and paragraph for blog information
 */
function About({ about, image = '/phoenix-spirit-animal.jpg' }) {
  return (
    <aside className="about-section">
      <figure className="about-figure">
        <img src={image} alt="phoenix spirit animal" />
        <figcaption>Phoenix spirit animal</figcaption>
      </figure>
      <div className="about-text">
        <p>
          My spirit animal is a phoenix: powerful, transformative, and resilient. I rise from challenges with
          fiery determination and love creating innovative, impactful experiences.
        </p>
        <p>
          As a developer, I thrive on learning new technologies and solving complex problems. My journey in tech
          has been filled with continuous growth, from mastering frontend frameworks to exploring backend architectures.
          I believe in the power of collaboration and sharing knowledge to build better digital experiences for everyone.
        </p>
      </div>
    </aside>
  );
}

export default About;