import "../styles/Navbar.css";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">
        <h2>BakeryShop</h2>
      </Link>

      {/* Navigation */}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/bakery-items">Bakery Items</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>

      {/* Right Section */}
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Search">
          <FiSearch />
        </button>

        <button className="icon-btn cart-btn" aria-label="Cart">
          <FiShoppingCart />
          <span className="cart-count">0</span>
        </button>

        <Link to="/login" className="login-btn">
          <FiUser />
          <span>Login</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;