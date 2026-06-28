import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id:1,
    name:"Sophia Johnson",
    course:"Full Stack Development",
    image:"https://randomuser.me/api/portraits/women/44.jpg",
    review:"The instructors are amazing. The projects helped me get my first internship."
  },
  {
    id:2,
    name:"Michael Brown",
    course:"Python Programming",
    image:"https://randomuser.me/api/portraits/men/32.jpg",
    review:"Professional platform with easy navigation. Highly recommended."
  },
  {
    id:3,
    name:"Emma Wilson",
    course:"UI UX Design",
    image:"https://randomuser.me/api/portraits/women/68.jpg",
    review:"One of the best online learning platforms. The courses are practical and engaging."
  }
];

function Testimonials(){

return(

<section className="testimonials">

<div className="section-heading">

<h2>Student Success Stories</h2>

<p>Hear from learners who achieved their career goals.</p>

</div>

<div className="testimonial-grid">

{reviews.map((review)=>(

<div className="testimonial-card" key={review.id}>

<img src={review.image} alt={review.name}/>

<h3>{review.name}</h3>

<span>{review.course}</span>

<div className="stars">

<FaStar/><FaStar/><FaStar/><FaStar/><FaStar/>

</div>

<p>{review.review}</p>

</div>

))}

</div>

</section>

)

}

export default Testimonials;