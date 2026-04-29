import React from 'react';

/**
 * Header Component
 *
 * Description: Displays the main title/header of the blog
 * Props: name (string) - The title text to display
 * Connected to: App.jsx (parent component)
 * Functionality: Renders a semantic <header> element with an <h1> containing the blog name
 */
function Header({ name }) {
  return (
    <header className="page-header">
      <div className="page-header__content">
        <span className="page-header__badge">My Persona</span>
        <h1>{name}</h1>
      </div>
    </header>
  );
}

export default Header;
