import { useParams, Link } from "react-router-dom";
import { students, classes, courseStudents } from "../data/dummyData";

export default function CourseStudents() {
  const { id } = useParams();
  const c = classes.find((x) => x.id === Number(id));
  const ids = courseStudents[Number(id)] || [];
  const list = students.filter((s) => ids.includes(s.id));

  return (
    <div className="container">
      <div className="card" style={{ overflowX: "auto" }}>
        <h2>Students: {c ? c.title : "Course"}</h2>
        {list.length === 0 ? (
          <p>No students enrolled yet.</p>
        ) : (
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="row">
          <Link to="/my-courses" className="btn btn-outline">Back</Link>
        </div>
      </div>
    </div>
  );
}