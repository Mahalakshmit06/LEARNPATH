import "./Reviews.css";
import { FaStar } from "react-icons/fa";

function Reviews() {
  return (
    <div className="reviews-section">

      <h2>Student Reviews</h2>

      <div className="review-card">

        <h3>Emma Wilson</h3>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        <p>
          Amazing course. Everything is explained
          clearly with real-world projects.
        </p>

      </div>

      <div className="review-card">

        <h3>Michael Brown</h3>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        <p>
          One of the best web development courses
          available online.
        </p>

      </div>

    </div>
  );
}

export default Reviews;