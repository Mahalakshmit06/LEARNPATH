import "./CourseCard.css";
import {
  FaStar,
  FaClock,
  FaUserGraduate,
  FaArrowRight
} from "react-icons/fa";
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="course-card">

      <div className="course-image">

        <img
          src={course.image}
          alt={course.title}
        />

        <span className="course-category">
          {course.category}
        </span>

      </div>

      <div className="course-content">

        <h3>{course.title}</h3>

        <p className="instructor">
          By {course.instructor}
        </p>

        <div className="course-info">

          <span>
            <FaStar />
            {course.rating}
          </span>

          <span>
            <FaClock />
            {course.duration}
          </span>

        </div>

        <div className="course-info">

          <span>
            <FaUserGraduate />
            {course.students} Students
          </span>

        </div>

        <div className="course-footer">

          <h2>{course.price}</h2>

          <div className="course-buttons">

            <Link
              to={`/courses/${course.id}`}
              className="details-btn"
            >
              Details
            </Link>

            <button className="enroll-btn">
              Enroll
              <FaArrowRight />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CourseCard;