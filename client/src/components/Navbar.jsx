import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🍽 RecipeHub
        </Link>

        <ul className="navbar-links">
          <li>
            <Link to="/">Recipes</Link>
          </li>

          {token && (
            <li>
              <Link to="/new">Add Recipe</Link>
            </li>
          )}

          {!token ? (
            <>
              <li>
                <Link to="/login" className="btn-outline">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <li>
              <button onClick={handleLogout} className="btn-outline">
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
