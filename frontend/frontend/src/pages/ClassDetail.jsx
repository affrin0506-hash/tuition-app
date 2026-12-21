import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getClass } from "../api/classes";

export default function ClassDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [c, setC] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getClass(id).then(setC).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container"><p>{error}</p></div>;
  if (!c) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>{c.title}</h2>
        <span className="badge">{c.subject}</span>
        <p>Teacher: {c.teacherName}</p>
        <p>Fee: ₹{c.fee}</p>
        <div className="row">
          <button className="btn" onClick={() => alert("Payment coming soon")}>Pay</button>
          <button className="btn btn-outline" onClick={() => navigate(`/room/${c.id}`)}>Join class</button>
        </div>
      </div>
    </div>
  );
}