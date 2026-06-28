import "./Courses.css";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CourseCard from "../../components/course/CourseCard/CourseCard";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    instructor: "John Smith",
    price: "₹3,999",
    rating: "4.9",
    students: "12,450",
    duration: "45 Hours",
    category: "Development",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
  },
  {
    id: 2,
    title: "Python Programming",
    instructor: "David Miller",
    price: "₹2,999",
    rating: "4.8",
    students: "10,220",
    duration: "38 Hours",
    category: "Programming",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700"
  },
  {
    id: 3,
    title: "UI UX Design",
    instructor: "Sarah Wilson",
    price: "₹2,499",
    rating: "4.9",
    students: "8,530",
    duration: "30 Hours",
    category: "Design",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
  },
  {
    id: 4,
    title: "Artificial Intelligence",
    instructor: "James Lee",
    price: "₹4,999",
    rating: "5.0",
    students: "6,450",
    duration: "60 Hours",
    category: "AI",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700"
  }
];

function Courses() {
  return (
    <>
      <Navbar />

      <section className="courses-page">

        <div className="courses-header">

          <h1>Explore Professional Courses</h1>

          <p>
            Learn new skills from experienced instructors and
            achieve your career goals.
          </p>

        </div>

        <div className="courses-grid">

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Courses;