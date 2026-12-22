import { Link } from "react-router-dom";
import { dummyUser as user } from "../data/dummyUser";

const extra = {
  phone: "9876500000",
  city: "Tirunelveli",
  joined: "2026-12-01",
  student: { courses: 2, upcoming: 3, attendance: "85%" },
  teacher: { courses: 3, students: 24, sessions: 12 },
};

export default function Profile() {
  const stats =
    user.role === "student"
      ? [
          { icon: "📚", num: extra.student.courses, label: "Courses enrolled" },
          { icon: "🎥", num: extra.student.upcoming, label: "Upcoming classes" },
          { icon: "✅", num: extra.student.attendance, label: "Attendance" },
        ]
      : user.role === "teacher"
      ? [
          { icon: "📚", num: extra.teacher.courses, label: "Courses created" },
          { icon: "🎓", num: extra.teacher.students, label: "Students" },
          { icon: "🗓️", num: extra.teacher.sessions, label: "Sessions held" },
        ]
      : [];

  return (
    <div className="container">
      <div className="profile-head">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h2 style={{ margin: 0, color: "#fff" }}>{user.name}</h2>
          <span className="badge">{user.role}</span>
        </div>
      </div>

      {stats.length > 0 && (
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="icon">{s.icon}</div>
              <div>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <h3>Personal details</h3>
        <div className="detail"><span>Full name</span><strong>{user.name}</strong></div>
        <div className="detail"><span>Email</span><strong>{user.email}</strong></div>
        <div className="detail"><span>Phone</span><strong>{extra.phone}</strong></div>
        <div className="detail"><span>City</span><strong>{extra.city}</strong></div>
        <div className="detail"><span>Role</span><strong style={{ textTransform: "capitalize" }}>{user.role}</strong></div>
        <div className="detail"><span>Member since</span><strong>{new Date(extra.joined).toLocaleDateString()}</strong></div>
        <div className="row">
          <Link to="/profile/edit" className="btn">Edit profile</Link>
          {user.role === "student" && <Link to="/payments" className="btn btn-outline">Payment history</Link>}
        </div>
      </div>
    </div>
  );
}