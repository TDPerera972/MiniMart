import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-[#03151c] text-white px-8 py-4 shadow-lg">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-400">
          Minimart
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 text-lg">

          <li>
            <Link to="/" className="hover:text-green-400">
              Home
            </Link>
          </li>

          <li>
            <Link to="/products" className="hover:text-green-400">
              Products
            </Link>
          </li>

          <li>
            <Link to="/login" className="hover:text-green-400">
              Login
            </Link>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;