import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Register.css";

function Register() {

  const [role, setRole] = useState("customer");

  const navigate = useNavigate();

  // Register Function
  const handleRegister = () => {

    alert("Registered Successfully!");

    navigate("/login");

  };

  return (

    <div className="register-page">

      <div className="register-card">

        <h1 className="register-title">
          Create Account
        </h1>

        <p className="register-subtitle">
          Join MiniMart and start your journey
        </p>

        {/* Role */}
        <label className="register-label">
          Account Type
        </label>

        <select
          className="register-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="customer">Customer</option>
          <option value="seller">Seller</option>
        </select>

        {/* Full Name */}
        <input
          type="text"
          placeholder="Full Name"
          className="register-input"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          className="register-input"
        />

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="register-input"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="register-input"
        />

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          className="register-input"
        />

        {/* Seller Fields */}
        {role === "seller" && (

          <div className="seller-box">

            <h2 className="seller-title">
              Seller Information
            </h2>

            <input
              type="text"
              placeholder="Business Name"
              className="register-input"
            />

            <input
              type="text"
              placeholder="Contact Number"
              className="register-input"
            />

            <textarea
              placeholder="Business Address"
              className="register-textarea"
            ></textarea>

            <select className="register-select">

              <option>Select Business Category</option>

              <option>Flowers</option>
              <option>Handmade Items</option>
              <option>Gift Boxes</option>
              <option>Clothing</option>
              <option>Beauty Products</option>
              <option>Electronics</option>
              <option>Food & Drinks</option>

            </select>

          </div>

        )}

        {/* Register Button */}
        <button
          className="register-btn"
          onClick={handleRegister}
        >
          Register
        </button>

        {/* Login */}
        <p className="login-text">

          Already have an account?{" "}

          <Link to="/login" className="login-link">
            Login
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Register;