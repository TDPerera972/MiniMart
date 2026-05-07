import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  // Login Function
  const handleLogin = () => {

    alert("Login Successful!");

    navigate("/shop");

  };

  return (

    <div>

      <div className="login-page">

        <div className="login-card">

          <h1 className="login-title">
            Login
          </h1>

          {/* Username or Email */}
          <input
            type="text"
            placeholder="Username or Email"
            className="login-input"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="login-input"
          />

          {/* Forgot Password */}
          <div className="forgot-password">

            <a href="#">
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button
            className="login-btn"
            onClick={handleLogin}
          >
            Login
          </button>

          {/* Register Button */}
          <Link to="/register">

            <button className="register-btn">
              Register
            </button>

          </Link>

        </div>

      </div>

    </div>

  );
}

export default Login;