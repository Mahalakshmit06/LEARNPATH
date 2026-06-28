import "./WhyChoose.css";
import {
  FaLaptopCode,
  FaCertificate,
  FaInfinity,
  FaUsers
} from "react-icons/fa";

function WhyChoose() {

  const features = [

    {
      icon: <FaLaptopCode />,
      title: "Industry Ready Courses",
      text: "Learn from practical projects designed for real careers."
    },

    {
      icon: <FaCertificate />,
      title: "Certificates",
      text: "Earn certificates after successfully completing courses."
    },

    {
      icon: <FaInfinity />,
      title: "Lifetime Access",
      text: "Access your purchased courses anytime."
    },

    {
      icon: <FaUsers />,
      title: "Expert Mentors",
      text: "Learn directly from experienced professionals."
    }

  ];

  return (

    <section className="why">

      <div className="why-title">

        <h2>Why Choose LearnPath?</h2>

        <p>
          Everything you need to learn, practice and grow.
        </p>

      </div>

      <div className="why-grid">

        {features.map((feature,index)=>(

          <div className="why-card" key={index}>

            <div className="why-icon">

              {feature.icon}

            </div>

            <h3>{feature.title}</h3>

            <p>{feature.text}</p>

          </div>

        ))}

      </div>

    </section>

  );
}

export default WhyChoose;