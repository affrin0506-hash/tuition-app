import { useState } from "react";
import { students, teachers, payments, classes } from "../data/dummyData";

const tabs = ["students", "teachers", "classes", "payments"];

export default function Admin() {
  const [tab, setTab] = useState("students");

  return (
    <div className="container">
      <h2>Admin</h2>
      <div className="row">
        {tabs.map((t) => (
          <button key={t} className={tab === t ? "btn" : "btn btn-outline"} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginTop: 16, overflowX: "auto" }}>
        {tab === "students" && (
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td></tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "teachers" && (
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Subject</th></tr></thead>
            <tbody>
              {teachers.map((t) => (
                <tr key={t.id}><td>{t.name}</td><td>{t.email}</td><td>{t.subject}</td></tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "classes" && (
          <table className="table">
            <thead><tr><th>Title</th><th>Subject</th><th>Fee</th></tr></thead>
            <tbody>
              {classes.map((c) => (
                <tr key={c.id}><td>{c.title}</td><td>{c.subject}</td><td>₹{c.fee}</td></tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "payments" && (
          <table className="table">
            <thead><tr><th>ID</th><th>Student</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td><td>{p.student}</td><td>₹{p.amount}</td><td>{p.date}</td>
                  <td><span className={p.status === "paid" ? "badge badge-green" : "badge badge-red"}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}