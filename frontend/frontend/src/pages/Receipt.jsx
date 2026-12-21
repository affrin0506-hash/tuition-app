import { useParams, Link } from "react-router-dom";
import { payments, classes } from "../data/dummyData";

export default function Receipt() {
  const { id } = useParams();
  const p = payments.find((x) => x.id === id);
  if (!p) return <div className="container"><p>Receipt not found.</p></div>;
  const c = classes.find((x) => x.id === p.classId);

  return (
    <div className="container">
      <div className="card">
        <h2>Payment receipt</h2>
        <p>Receipt no: {p.id}</p>
        <p>Student: {p.student}</p>
        <p>Class: {c ? c.title : "-"}</p>
        <p>Amount: ₹{p.amount}</p>
        <p>Date: {p.date}</p>
        <p>Status: <span className="badge badge-green">{p.status}</span></p>
        <div className="row">
          <Link to="/my-classes" className="btn btn-outline">Back to my classes</Link>
        </div>
      </div>
    </div>
  );
}