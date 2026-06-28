import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaSearch,
  FaUserCircle
} from "react-icons/fa";

import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <div className="navbar-logo">

        <Link to="/" className="logo">

          <FaGraduationCap className="logo-icon"/>

          <span>LearnPath</span>

        </Link>

      </div>

      <div className="navbar-links">

        <Link to="/">Home</Link>

        <Link to="/courses">Courses</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </div>

      <div className="navbar-actions">

        <div className="search-box">

          <FaSearch/>

          <input
            type="text"
            placeholder="Search courses..."
          />

        </div>

        <Link
          to="/login"
          className="login-btn"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="register-btn"
        >
          Register
        </Link>

        <FaUserCircle className="profile-icon"/>

      </div>

    </nav>

  );

}

export default Navbar;