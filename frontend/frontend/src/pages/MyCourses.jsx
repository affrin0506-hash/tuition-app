import { Link } from "react-router-dom";
import { classes } from "../data/dummyData";

export default function MyCourses() {
  return (
    <div className="container">
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <h2>My courses</h2>
        <Link to="/create-class" className="btn">Create course</Link>
      </div>
      <div className="grid">
        {classes.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <span className="badge">{c.subject}</span>
            <p>Fee: ₹{c.fee}</p>
            <div className="row">
              <Link to={`/my-courses/${c.id}/students`} className="btn btn-outline">Students</Link>
              <Link to={`/my-courses/${c.id}/schedule`} className="btn">Schedule</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}