import React from "react";
import { Search, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";

import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Left */}
      <div className="navbar-left">
        <h2 className="navbar-title">Dashboard</h2>
      </div>

      {/* Center */}
      <div className="navbar-center">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search data..." />
        </div>
      </div>

      {/* Right */}
      <div className="navbar-right">
        <button className="icon-btn">
          <CircleHelp size={20} />
        </button>

        <Link to="/seller/profile" className="profile-section">
          <div className="profile-info">
            <h4>Alex Rivera</h4>
            <span>Store Manager</span>
          </div>

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Profile"
            className="profile-image"
          />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
