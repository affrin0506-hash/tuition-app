import { sessions, classes } from "../data/dummyData";

export default function Previous() {
  const list = sessions.filter((s) => s.status === "completed");
  return (
    <div className="container">
      <div className="card" style={{ overflowX: "auto" }}>
        <h2>Previous classes</h2>
        <table className="table">
          <thead><tr><th>Class</th><th>Date</th><th>Attendance</th></tr></thead>
          <tbody>
            {list.map((s) => {
              const c = classes.find((x) => x.id === s.classId);
              return (
                <tr key={s.id}>
                  <td>{c ? c.title : "-"}</td>
                  <td>{new Date(s.start).toLocaleString()}</td>
                  <td>
                    <span className={s.attended ? "badge badge-green" : "badge badge-red"}>
                      {s.attended ? "Present" : "Absent"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}