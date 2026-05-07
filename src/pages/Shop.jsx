import "../styles/Shop.css";
import { Link } from "react-router-dom";

function Shop() {

  const isSeller = true;

  return (

    <div className="shop-page">

      {/* Navbar */}
      <div className="shop-navbar">

        {/* Logo */}
        <h1 className="shop-logo">
          MiniMart
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          className="shop-search"
        />

        {/* Menu */}
        <div className="shop-menu">

          {/* Catalog */}
          <select className="catalog-select">

            <option>Catalog</option>

            <option>Flowers</option>
            <option>Gift Boxes</option>
            <option>Handmade Items</option>
            <option>Clothing</option>
            <option>Beauty Products</option>
            <option>Electronics</option>

          </select>

          <a href="#">
            Help
          </a>

          <a href="#">
            Profile
          </a>

          <Link to="/login">
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>

      {/* Seller Bar */}
      {isSeller && (

        <div className="seller-bar">

          <button className="seller-dashboard-btn">
            Seller Dashboard
          </button>

        </div>

      )}

      {/* Banner Section */}
      <div className="shop-banner-container">

        <div className="shop-banner">

          <div className="shop-banner-text">

            <h1>
              Discover Amazing Products
            </h1>

            <p>
              Shop from trusted local sellers and explore quality products only on MiniMart.
            </p>

            <button className="shop-banner-btn">
              Shop Now
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Shop;