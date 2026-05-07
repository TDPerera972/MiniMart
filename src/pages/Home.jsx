import heroImage from "../assets/home.png";
import "../styles/Home.css";

import { Link, useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div
      className="home-hero"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >

      {/* Overlay */}
      <div className="home-overlay"></div>

      {/* Top Buttons */}
      <div className="top-buttons">

        <Link to="/login">
          <button className="top-btn">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="top-btn register-btn-top">
            Register
          </button>
        </Link>

      </div>

      {/* Content */}
      <div className="home-content">

        <h1 className="home-title">
          Empower Your Business with MiniMart
        </h1>

        <p className="home-description">
          Your complete e-commerce solution for local entrepreneurs and modern buyers.
          Sell smarter, manage products with ease, track deliveries in real time,
          and grow your brand with confidence.
        </p>

        {/* Get Started */}
        <button
          className="home-btn"
          onClick={() => navigate("/shop")}
        >
          Get Started
        </button>

      </div>

    </div>

  );
}

export default Home;