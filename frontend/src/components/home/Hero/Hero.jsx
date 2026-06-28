import "./Hero.css";
import heroImage from "../../../assets/Jd.png";

import {
  FaSearch,
  FaPlayCircle,
  FaStar
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-badge">
          🚀 #1 Learning Platform
        </span>

        <h1>
          Learn New Skills &
          <span> Build Your Future</span>
        </h1>

        <p>
          Join thousands of learners mastering Web Development,
          Artificial Intelligence, Data Science, UI/UX Design,
          Cloud Computing and many more in-demand skills.
        </p>

        <div className="hero-search">

          <FaSearch className="search-icon"/>

          <input
            type="text"
            placeholder="Search your favourite course..."
          />

          <button>
            Search
          </button>

        </div>

        <div className="hero-buttons">

          <button className="explore-btn">
            Explore Courses
          </button>

          <button className="video-btn">
            <FaPlayCircle />
            Watch Demo
          </button>

        </div>

        <div className="hero-stats">

          <div>
            <h3>50K+</h3>
            <p>Students</p>
          </div>

          <div>
            <h3>500+</h3>
            <p>Courses</p>
          </div>

          <div>
            <h3>120+</h3>
            <p>Experts</p>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <img
          src={heroImage}
          alt="LearnPath"
          className="hero-image"
        />

        

          

        </div>

      

    </section>
  );
}

export default Hero;