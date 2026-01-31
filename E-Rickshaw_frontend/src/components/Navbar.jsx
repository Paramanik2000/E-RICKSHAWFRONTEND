import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth.context";
import "../styles/navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">🚕 E-Rickshaw</h2>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/book-ride">Book Ride</Link>
      </div>

      <div className="navbar-right">
        <span className="user-email">{user.email}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
