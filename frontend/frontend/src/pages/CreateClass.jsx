import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClass } from "../api/classes";

export default function CreateClass() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", subject: "", fee: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await createClass({ ...form, fee: Number(form.fee) });
      navigate("/classes");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create course</h2>
        <form onSubmit={submit} className="form">
          <label>Title</label>
          <input name="title" value={form.title} onChange={update} required />
          <label>Subject</label>
          <input name="subject" value={form.subject} onChange={update} required />
          <label>Fee (₹)</label>
          <input name="fee" type="number" min="0" value={form.fee} onChange={update} required />
          {error && <p style={{ color: "#b02a2a" }}>{error}</p>}
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Create course"}
          </button>
        </form>
      </div>
    </div>
  );
}