import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { sessions, classes } from "../data/dummyData";

export default function ScheduleSession() {
  const { id } = useParams();
  const navigate = useNavigate();
  const c = classes.find((x) => x.id === Number(id));
  const [start, setStart] = useState("");

  const submit = (e) => {
    e.preventDefault();
    sessions.push({
      id: sessions.length + 1,
      classId: Number(id),
      start,
      status: "upcoming",
      attended: null,
    });
    navigate("/my-courses");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Schedule class: {c ? c.title : "Course"}</h2>
        <form onSubmit={submit} className="form">
          <label>Date and time</label>
          <input type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} required />
          <button className="btn" type="submit">Schedule</button>
        </form>
      </div>
    </div>
  );
}