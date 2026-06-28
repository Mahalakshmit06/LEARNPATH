import "./Statistics.css";
import {
  FaUserGraduate,
  FaBookOpen,
  FaChalkboardTeacher,
  FaAward,
} from "react-icons/fa";

function Statistics() {
  const stats = [
    {
      icon: <FaUserGraduate />,
      number: "50K+",
      title: "Students",
    },
    {
      icon: <FaBookOpen />,
      number: "500+",
      title: "Courses",
    },
    {
      icon: <FaChalkboardTeacher />,
      number: "120+",
      title: "Expert Mentors",
    },
    {
      icon: <FaAward />,
      number: "98%",
      title: "Success Rate",
    },
  ];

  return (
    <section className="statistics">

      <div className="statistics-title">
        <h2>Our Learning Impact</h2>
        <p>
          Trusted by thousands of learners worldwide.
        </p>
      </div>

      <div className="statistics-grid">

        {stats.map((item, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">
              {item.icon}
            </div>

            <h3>{item.number}</h3>

            <p>{item.title}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Statistics;