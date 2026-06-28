import "./FeaturedCourses.css";
import {
  FaStar,
  FaClock,
  FaUserGraduate
} from "react-icons/fa";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    instructor: "John Smith",
    price: "₹3,999",
    rating: "4.9",
    students: "12,450",
    duration: "45 Hours",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
  },
  {
    id: 2,
    title: "UI / UX Design Masterclass",
    instructor: "Sarah Wilson",
    price: "₹2,999",
    rating: "4.8",
    students: "8,920",
    duration: "30 Hours",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
  },
  {
    id: 3,
    title: "Python & AI Bootcamp",
    instructor: "David Miller",
    price: "₹4,499",
    rating: "5.0",
    students: "15,300",
    duration: "60 Hours",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600"
  }
];

function FeaturedCourses() {
  return (
    <section className="featured">

      <div className="section-heading">

        <h2>Featured Courses</h2>

        <p>
          Start learning with our most popular professional courses.
        </p>

      </div>

      <div className="course-container">

        {courses.map((course) => (

          <div className="featured-card" key={course.id}>

            <img
              src={course.image}
              alt={course.title}
            />

            <div className="featured-content">

              <h3>{course.title}</h3>

              <p className="instructor">
                {course.instructor}
              </p>

              <div className="course-meta">

                <span>
                  <FaStar />
                  {course.rating}
                </span>

                <span>
                  <FaClock />
                  {course.duration}
                </span>

              </div>

              <div className="course-meta">

                <span>
                  <FaUserGraduate />
                  {course.students}
                </span>

              </div>

              <div className="price-row">

                <h4>{course.price}</h4>

                <button>
                  Enroll
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedCourses;