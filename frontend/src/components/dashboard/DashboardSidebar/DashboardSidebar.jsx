import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaHome,
  FaBookOpen,
  FaPlayCircle,
  FaCertificate,
  FaHeart,
  FaUser,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

import "./DashboardSidebar.css";

function DashboardSidebar() {
  return (
    <aside className="dashboard-sidebar">

      <div className="sidebar-logo">

        <FaGraduationCap className="logo-icon" />

        <h2>LearnPath</h2>

      </div>

      <div className="student-card">

        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="Student"
        />

        <h3>Mahalakshmi</h3>

        <p>Student</p>

      </div>

      <nav className="sidebar-menu">

        <Link to="/student-dashboard">
          <FaHome />
          Dashboard
        </Link>

        <Link to="/my-courses">
          <FaBookOpen />
          My Courses
        </Link>

        <Link to="/continue-learning">
          <FaPlayCircle />
          Continue Learning
        </Link>

        <Link to="/certificates">
          <FaCertificate />
          Certificates
        </Link>

        <Link to="/wishlist">
          <FaHeart />
          Wishlist
        </Link>

        <Link to="/profile">
          <FaUser />
          Profile
        </Link>

        <Link to="/settings">
          <FaCog />
          Settings
        </Link>

      </nav>

      <button className="logout-btn">

        <FaSignOutAlt />

        Logout

      </button>

    </aside>
  );
}

export default DashboardSidebar;