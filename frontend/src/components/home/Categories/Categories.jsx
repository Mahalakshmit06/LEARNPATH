import "./Categories.css";
import {
  FaCode,
  FaPaintBrush,
  FaChartLine,
  FaRobot,
  FaDatabase,
  FaBullhorn,
  FaShieldAlt,
  FaCloud,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    title: "Web Development",
    icon: <FaCode />,
    courses: "120 Courses",
  },
  {
    id: 2,
    title: "UI / UX Design",
    icon: <FaPaintBrush />,
    courses: "85 Courses",
  },
  {
    id: 3,
    title: "Data Science",
    icon: <FaDatabase />,
    courses: "95 Courses",
  },
  {
    id: 4,
    title: "Artificial Intelligence",
    icon: <FaRobot />,
    courses: "60 Courses",
  },
  {
    id: 5,
    title: "Marketing",
    icon: <FaBullhorn />,
    courses: "70 Courses",
  },
  {
    id: 6,
    title: "Business",
    icon: <FaChartLine />,
    courses: "55 Courses",
  },
  {
    id: 7,
    title: "Cyber Security",
    icon: <FaShieldAlt />,
    courses: "40 Courses",
  },
  {
    id: 8,
    title: "Cloud Computing",
    icon: <FaCloud />,
    courses: "65 Courses",
  },
];

function Categories() {
  return (
    <section className="categories">

      <div className="section-title">
        <h2>Browse Top Categories</h2>
        <p>
          Choose your learning path from our most popular categories.
        </p>
      </div>

      <div className="categories-grid">

        {categories.map((category) => (
          <div className="category-card" key={category.id}>

            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <p>{category.courses}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;