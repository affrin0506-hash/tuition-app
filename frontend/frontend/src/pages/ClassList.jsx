import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getClasses } from "../api/classes";

const icons = { maths: "📐", science: "🔬", english: "📖", tamil: "✍️", physics: "⚛️", chemistry: "🧪", biology: "🧬", history: "🏛️", computer: "💻" };
const iconFor = (subject) => icons[subject.toLowerCase()] || "🎓";

export default function ClassList() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getClasses()
      .then(setClasses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container"><p>Loading courses...</p></div>;
  if (error) return <div className="container"><p>{error}</p></div>;

  return (
    <div className="container">
      <h2>Available courses</h2>
      {classes.length === 0 && <p>No courses yet.</p>}
      <div className="grid">
        {classes.map((c, i) => (
          <div key={c.id} className="card course">
            <div className={`banner b${(i % 3) + 1}`}>{iconFor(c.subject)}</div>
            <div className="body">
              <span className="badge">{c.subject}</span>
              <h3 style={{ marginTop: 10 }}>{c.title}</h3>
              <p style={{ margin: 0, color: "var(--text-soft)" }}>by {c.teacherName}</p>
              <div className="price">₹{c.fee}</div>
              <Link to={`/classes/${c.id}`} className="btn">View course</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}