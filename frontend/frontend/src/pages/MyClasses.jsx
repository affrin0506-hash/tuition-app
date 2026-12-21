import { Link } from "react-router-dom";
import { classes, enrollments } from "../data/dummyData";

export default function MyClasses() {
  return (
    <div className="container">
      <h2>My classes</h2>
      <div className="grid">
        {enrollments.map((e) => {
          const c = classes.find((x) => x.id === e.classId);
          if (!c) return null;
          const paid = e.status === "paid";
          return (
            <div key={e.classId} className="card">
              <h3>{c.title}</h3>
              <span className={paid ? "badge badge-green" : "badge badge-red"}>
                {paid ? "Paid" : "Unpaid"}
              </span>
              <p>Fee: ₹{c.fee}</p>
              <div className="row">
                {paid ? (
                  <>
                    <Link to={`/room/${c.id}`} className="btn">Join class</Link>
                    <Link to={`/receipt/${e.paymentId}`} className="btn btn-outline">Receipt</Link>
                  </>
                ) : (
                  <button className="btn" onClick={() => alert("Payment coming soon")}>Pay now</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}