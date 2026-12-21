import { Link } from "react-router-dom";
import { sessions, classes } from "../data/dummyData";

export default function Upcoming() {
  const list = sessions.filter((s) => s.status === "upcoming");
  return (
    <div className="container">
      <h2>Upcoming classes</h2>
      {list.length === 0 && <p>No upcoming classes.</p>}
      <div className="grid">
        {list.map((s) => {
          const c = classes.find((x) => x.id === s.classId);
          return (
            <div key={s.id} className="card">
              <h3>{c ? c.title : "Class"}</h3>
              <p>{new Date(s.start).toLocaleString()}</p>
              <Link to={`/room/${s.classId}`} className="btn">Join class</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}