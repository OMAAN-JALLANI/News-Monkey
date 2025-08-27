import React from "react";
import App from "../App.css";
import IMF from "./image-not-found.png";

const Newslist = (props) => {
  const { title, description, imageUrl, newsUrl, author, date, source } = props;
  return (
    <div style={{ backgroundColor: "white", display: "flex", justifyContent: "center" }}>
      <div className="card mt-5 news-card">
        <div>
          <span className="badge rounded-pill news-badge">
            {source || author || "OMAAN JALLANI"}
          </span>
        </div>
        {imageUrl ? (
          <img src={imageUrl} className="card-img-top" alt="News Thumbnail" />
        ) : (
          <img src={IMF} className="card-img-top" >
      
          </img>
        )}

        <div className="card-body">
          <h5 className="card-title">{title ? `${title}...` : "No Title"}</h5>
          <p className="card-text">{description || "No description available."}</p>

          <p className="mb-1" style={{ fontSize: "12px" }}>
            <strong>Author:</strong> {author?.slice(0, 20) || source || "Unknown"}
          </p>
          <p className="mb-2" style={{ fontSize: "12px" }}>
            <strong>Published On:</strong> {date ? date.slice(0, 10) : "N/A"}
          </p>

          <a href={newsUrl || "#"} target="_blank" rel="noreferrer" className="btn btn-danger news-btn">
            Explore more...
          </a>
        </div>
      </div>
    </div>
  );
};

export default Newslist;
