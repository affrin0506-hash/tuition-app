import { Link, useNavigate, useLocation } from "react-router-dom";
import { dummyUser as user } from "../data/dummyUser";
import { isLoggedIn, setLoggedIn } from "../data/session";

export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-render on page change so login state stays fresh
  const role = user.role;
  const loggedIn = isLoggedIn();

  const logout = () => {
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <span className="brand">🎓 Tuition App</span>

      {!loggedIn && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}

      {loggedIn && (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/classes">Courses</Link>

          {role === "student" && (
            <>
              <Link to="/my-classes">My classes</Link>
              <Link to="/upcoming">Upcoming</Link>
              <Link to="/previous">Previous</Link>
              <Link to="/payments">Payments</Link>
            </>
          )}

          {role === "teacher" && (
            <>
              <Link to="/my-courses">My courses</Link>
              <Link to="/create-class">Create course</Link>
              <Link to="/attendance">Attendance</Link>
            </>
          )}

          {role === "admin" && <Link to="/admin">Admin</Link>}
          <Link to="/profile">Profile</Link>
          <button className="nav-btn" onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}