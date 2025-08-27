import React from "react";
import { Link } from "react-router-dom";
import logo from "./logo.jpg";
import "../App.css";

const navItems = [
  { name: "Business", path: "/business" },
  { name: "Entertainment", path: "/entertainment" },
  { name: "General", path: "/general" },
  { name: "Health", path: "/health" },
  { name: "Science", path: "/science" },
  { name: "Sports", path: "/sports" },
  { name: "Technology", path: "/technology" },
  { name: "Music", path: "/music" },
  { name: "Nation", path: "/nation" },
];

const Navbar = () => {
  return (
    <nav className="navbar fixed-top navbar-expand-lg " style={{
      backgroundColor: "#dc3546",
    }}>
      <div className="container-fluid">
        <div
          className="logo"
          style={{
            height: "40px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img src={logo} alt="logo" style={{ maxHeight: "100%", maxWidth: "100%" }} />
        </div>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navItems.map((item, index) => (
              <li className="nav-item" key={index}>
                <Link className="nav-link mx-1" to={item.path} style={{ color: "black" }}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
