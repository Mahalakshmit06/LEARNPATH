import "./CourseDetails.css";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import InstructorCard from "../../components/course/InstructorCard/InstructorCard";
import Reviews from "../../components/course/Reviews/Reviews";
import RelatedCourses from "../../components/course/RelatedCourses/RelatedCourses";

import {
  FaStar,
  FaUserGraduate,
  FaClock,
  FaLanguage,
  FaSignal,
  FaPlayCircle,
  FaCheckCircle
} from "react-icons/fa";

function CourseDetails() {
  return (
    <>
      <Navbar />

      <section className="course-details">

        {/* LEFT SIDE */}

        <div className="course-left">

          <span className="course-tag">
            Web Development
          </span>

          <h1>
            Full Stack Web Development Bootcamp
          </h1>

          <p className="course-description">
            Master HTML, CSS, JavaScript, React, Node.js,
            Express.js and MongoDB by building real-world
            projects from beginner to advanced level.
          </p>

          <div className="course-rating">

            <span>
              <FaStar />
              4.9 Rating
            </span>

            <span>
              <FaUserGraduate />
              12,450 Students
            </span>

            <span>
              <FaClock />
              45 Hours
            </span>

            <span>
              <FaLanguage />
              English
            </span>

            <span>
              <FaSignal />
              Beginner to Advanced
            </span>

          </div>

          {/* Learning Outcomes */}

          <div className="learning-box">

            <h2>What You'll Learn</h2>

            <ul>

              <li>
                <FaCheckCircle />
                Build complete MERN Stack Applications
              </li>

              <li>
                <FaCheckCircle />
                Create Professional REST APIs
              </li>

              <li>
                <FaCheckCircle />
                Authentication using JWT
              </li>

              <li>
                <FaCheckCircle />
                MongoDB Database Design
              </li>

              <li>
                <FaCheckCircle />
                Responsive React UI
              </li>

              <li>
                <FaCheckCircle />
                Deploy Applications Online
              </li>

            </ul>

          </div>

          {/* Curriculum */}

          <div className="curriculum">

            <h2>Course Curriculum</h2>

            <div className="lesson">
              <FaPlayCircle />
              Introduction & Course Overview
            </div>

            <div className="lesson">
              <FaPlayCircle />
              HTML5 & CSS3 Complete Guide
            </div>

            <div className="lesson">
              <FaPlayCircle />
              Modern JavaScript (ES6+)
            </div>

            <div className="lesson">
              <FaPlayCircle />
              React.js Fundamentals
            </div>

            <div className="lesson">
              <FaPlayCircle />
              React Router & State Management
            </div>

            <div className="lesson">
              <FaPlayCircle />
              Node.js & Express.js
            </div>

            <div className="lesson">
              <FaPlayCircle />
              MongoDB Database
            </div>

            <div className="lesson">
              <FaPlayCircle />
              JWT Authentication
            </div>

            <div className="lesson">
              <FaPlayCircle />
              Deployment & Final Project
            </div>

          </div>

          {/* Instructor */}

          <InstructorCard />

          {/* Student Reviews */}

          <Reviews />

        </div>

        {/* RIGHT SIDE */}

        <div className="course-right">

          <div className="purchase-card">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
              alt="Course"
            />

            <h2>₹3,999</h2>

            <button className="enroll-button">
              Enroll Now
            </button>

            <button className="wishlist-button">
              Add to Wishlist
            </button>

            <div className="includes">

              <h3>This Course Includes</h3>

              <p>✔ 45 Hours On-demand Video</p>

              <p>✔ 120+ Video Lessons</p>

              <p>✔ 15 Downloadable Resources</p>

              <p>✔ 20 Coding Assignments</p>

              <p>✔ Lifetime Access</p>

              <p>✔ Access on Mobile & Desktop</p>

              <p>✔ Certificate of Completion</p>

            </div>

          </div>

          {/* Related Courses */}

          <RelatedCourses />

        </div>

      </section>

      <Footer />

    </>
  );
}

export default CourseDetails;