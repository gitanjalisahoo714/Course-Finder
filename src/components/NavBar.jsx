import { Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import useTheme from "../context/useTheme";

const NavBar = () => {
  const { user, logout } = useAuth();
  const { toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🎓 CourseFinder</Link>

      <div>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/profile">Profile</Link>
        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
        <button onClick={toggleTheme}>🌙</button>
      </div>
    </nav>
  );
};

export default NavBar;
