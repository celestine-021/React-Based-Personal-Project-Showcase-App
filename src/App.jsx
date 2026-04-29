import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Hobbies from './components/Hobbies';
import ArticleList from './components/ArticleList';
import blog from './data/blog';
import './App.css';

/**
 * App Component
 *
 * Description: Root component for the personal blog site
 * Props: None (uses data from blog.js)
 * Connected to:
 *   - Header.jsx (child component, passes blog name)
 *   - About.jsx (child component, passes blog about and image)
 *   - Hobbies.jsx (child component, renders hobby list)
 *   - ArticleList.jsx (child component, passes blog posts)
 * Functionality: Renders the main blog layout with header, about section, hobbies, and article list
 */
function App() {
  return (
    <div className="app-shell">
      <Header name={blog.name} />
      <main className="app-main">
        <About about={blog.about} image="/phoenix-spirit-animal.jpg" />
        <Hobbies />
        <ArticleList posts={blog.posts} />
      </main>
    </div>
  );
}

export default App;