import { attendance } from "../data/dummyData";

export default function Attendance() {
  return (
    <div className="container">
      <div className="card">
        <h2>Attendance</h2>
        <table className="table">
          <thead>
            <tr><th>Student</th><th>Joined</th><th>Left</th><th>Minutes</th></tr>
          </thead>
          <tbody>
            {attendance.map((a) => (
              <tr key={a.student}>
                <td>{a.student}</td><td>{a.joinedAt}</td><td>{a.leftAt}</td><td>{a.minutes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}