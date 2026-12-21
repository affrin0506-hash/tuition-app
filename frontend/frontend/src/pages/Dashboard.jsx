import { Link } from "react-router-dom";
import { dummyUser as user } from "../data/dummyUser";

export default function Dashboard() {
  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome back, {user.name} 👋</h1>
        {user.role === "student" && <p>Keep learning every day. Your next live class is waiting for you.</p>}
        {user.role === "teacher" && <p>Inspire your students. Manage your courses and live sessions.</p>}
        {user.role === "admin" && <p>Keep an eye on students, teachers, courses and payments.</p>}

        {user.role === "student" && <Link to="/upcoming" className="btn">View upcoming classes</Link>}
        {user.role === "teacher" && <Link to="/my-courses" className="btn">Go to my courses</Link>}
        {user.role === "admin" && <Link to="/admin" className="btn">Open admin panel</Link>}
      </div>

      <div className="stats">
        <div className="stat"><div className="icon">📚</div><div><div className="num">3</div><div className="label">Courses</div></div></div>
        <div className="stat"><div className="icon">🎥</div><div><div className="num">2</div><div className="label">Upcoming classes</div></div></div>
        <div className="stat"><div className="icon">💳</div><div><div className="num">1</div><div className="label">Pending payment</div></div></div>
      </div>

      <div className="card">
        <h3>Quick links</h3>
        <div className="row">
          <Link to="/classes" className="btn">Browse courses</Link>
          <Link to="/profile" className="btn btn-outline">My profile</Link>
        </div>
      </div>
    </div>
  );
}