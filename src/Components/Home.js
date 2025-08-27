import React from 'react';

const Home = (props) => {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="headline">Stay Informed with Omaan's News</h1>
        <p className="subtext">Get the latest headlines from trusted sources in one click.</p>
        <a href="/news">
          <button className="explore-btn"  >Explore News</button>
        </a>
      </div>
    </div>
  );
};

export default Home;
