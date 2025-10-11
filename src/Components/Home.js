import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  "business",
  "entertainment",
  "general",
  "health",
  "science",
  "sports",
  "technology",
];

const Home = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/news/${category}`);
  };

  return (
    <div className="container" style={{ marginTop: "100px", textAlign: "center" }}>
      <h2>Welcome to News App</h2>
      <p>Select a category to get started:</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        {categories.map((cat, i) => (
          <button
            key={i}
            className="btn btn-primary"
            onClick={() => handleCategoryClick(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;
