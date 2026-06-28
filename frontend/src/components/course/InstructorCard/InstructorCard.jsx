import "./InstructorCard.css";

function InstructorCard() {
  return (
    <div className="instructor-card">

      <h2>Instructor</h2>

      <div className="instructor-info">

        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Instructor"
        />

        <div>

          <h3>John Smith</h3>

          <p>Senior Full Stack Developer</p>

          <span>
            12+ Years Experience
          </span>

        </div>

      </div>

      <p className="instructor-bio">
        John has trained over 50,000 students worldwide
        and specializes in MERN Stack Development,
        Cloud Technologies and System Design.
      </p>

    </div>
  );
}

export default InstructorCard;