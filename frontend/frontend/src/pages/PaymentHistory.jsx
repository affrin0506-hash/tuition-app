import { Link } from "react-router-dom";
import { payments, students, classes } from "../data/dummyData";

export default function PaymentHistory() {
  return (
    <div className="container">
      <div className="card" style={{ overflowX: "auto" }}>
        <h2>Payment history</h2>
        <table className="table">
          <thead>
            <tr><th>Receipt</th><th>Class</th><th>Amount</th><th>Date</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {payments.map((p) => {
              const c = classes.find((x) => x.id === p.classId);
              return (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{c ? c.title : "-"}</td>
                  <td>₹{p.amount}</td>
                  <td>{p.date}</td>
                  <td><span className={p.status === "paid" ? "badge badge-green" : "badge badge-red"}>{p.status}</span></td>
                  <td>{p.status === "paid" && <Link to={`/receipt/${p.id}`}>View</Link>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}