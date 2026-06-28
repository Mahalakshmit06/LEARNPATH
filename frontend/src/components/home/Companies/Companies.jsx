import "./Companies.css";
import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
  FaApple,
} from "react-icons/fa";
import { SiNetflix } from "react-icons/si";

function Companies() {
  return (
    <section className="companies">

      <div className="companies-heading">

        <p>Trusted by learners working at</p>

      </div>

      <div className="companies-container">

        <div className="company-card">
          <FaGoogle />
          <span>Google</span>
        </div>

        <div className="company-card">
          <FaMicrosoft />
          <span>Microsoft</span>
        </div>

        <div className="company-card">
          <FaAmazon />
          <span>Amazon</span>
        </div>

        <div className="company-card">
          <FaApple />
          <span>Apple</span>
        </div>

        <div className="company-card">
          <SiNetflix />
          <span>Netflix</span>
        </div>

      </div>

    </section>
  );
}

export default Companies;