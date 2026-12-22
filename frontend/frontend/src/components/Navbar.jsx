import { Link } from "react-router-dom";
import { dummyUser as user } from "../data/dummyUser";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">Tuition App</span>
      <Link to="/">Dashboard</Link>
      {/* <Link to="/classes">Courses</Link> */}

      {user.role === "student" && (
        <>
          <Link to="/my-classes">My classes</Link>
          <Link to="/upcoming">Upcoming</Link>
          <Link to="/previous">Previous</Link>
          <Link to="/payments">Payments</Link>
        </>
      )}

      {user.role === "teacher" && (
        <>
          <Link to="/my-courses">My courses</Link>
          <Link to="/create-class">Create course</Link>
          <Link to="/attendance">Attendance</Link>
        </>
      )}

<Link to="/profile" className="profile-link">👤</Link>

{user.role === "admin" && <Link to="/admin">Admin</Link>}
    </nav>
  );
}