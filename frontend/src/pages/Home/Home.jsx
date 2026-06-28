import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import Hero from "../../components/home/Hero/Hero";
import Companies from "../../components/home/Companies/Companies";
import Categories from "../../components/home/Categories/Categories";
import FeaturedCourses from "../../components/home/FeaturedCourses/FeaturedCourses";
import Statistics from "../../components/home/Statistics/Statistics";
import WhyChoose from "../../components/home/WhyChoose/WhyChoose";
import Testimonials from "../../components/home/Testimonials/Testimonials";
import Newsletter from "../../components/home/Newsletter/Newsletter";

import "./Home.css";

function Home() {

return (

<>

<Navbar/>

<main>

<Hero/>

<Companies/>

<Categories/>

<FeaturedCourses/>

<Statistics/>

<WhyChoose/>

<Testimonials/>

<Newsletter/>

</main>

<Footer/>

</>

);

}

export default Home;