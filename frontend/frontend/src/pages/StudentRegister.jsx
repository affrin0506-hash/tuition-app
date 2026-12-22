import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const initial = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
  grade: "",
  school: "",
  city: "",
  parentName: "",
  parentPhone: "",
  password: "",
  confirm: "",
  agree: false,
};

const grades = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];

export default function StudentRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a 10-digit phone number.";
    if (!form.dob) e.dob = "Date of birth is required.";
    if (!form.gender) e.gender = "Select a gender.";
    if (!form.grade) e.grade = "Select your class.";
    if (!form.parentName.trim()) e.parentName = "Parent or guardian name is required.";
    if (!/^\d{10}$/.test(form.parentPhone)) e.parentPhone = "Enter a 10-digit phone number.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match.";
    if (!form.agree) e.agree = "You must accept the terms.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      // TODO: call the signup API here when the backend is connected
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="container">
        <div className="card" style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 56 }}>🎉</div>
          <h2>Registration successful</h2>
          <p style={{ color: "var(--text-soft)" }}>
            Welcome, {form.name}. Your student account is ready (demo).
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <button className="btn" onClick={() => navigate("/classes")}>Browse courses</button>
          </div>
        </div>
      </div>
    );
  }

  const Field = ({ label, name, type = "text", placeholder }) => (
    <div className="field">
      <label>{label}</label>
      <input name={name} type={type} value={form[name]} onChange={update} placeholder={placeholder} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 720, margin: "0 auto" }}>
        <h2>Student registration</h2>
        <p style={{ color: "var(--text-soft)", marginTop: 0 }}>
          Create your account to join live classes.
        </p>

        <form onSubmit={submit} noValidate>
          <h3 className="form-section">Personal details</h3>
          <div className="form-grid">
            {Field({ label: "Full name", name: "name" })}
            {Field({ label: "Email", name: "email", type: "email" })}
            {Field({ label: "Phone", name: "phone", placeholder: "10-digit number" })}
            {Field({ label: "Date of birth", name: "dob", type: "date" })}

            <div className="field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={update}>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              {errors.gender && <span className="error">{errors.gender}</span>}
            </div>
          </div>

          <h3 className="form-section">School details</h3>
          <div className="form-grid">
            <div className="field">
              <label>Class</label>
              <select name="grade" value={form.grade} onChange={update}>
                <option value="">Select</option>
                {grades.map((g) => <option key={g}>{g}</option>)}
              </select>
              {errors.grade && <span className="error">{errors.grade}</span>}
            </div>
            {Field({ label: "School name (optional)", name: "school" })}
            {Field({ label: "City (optional)", name: "city" })}
          </div>

          <h3 className="form-section">Parent or guardian</h3>
          <div className="form-grid">
            {Field({ label: "Parent name", name: "parentName" })}
            {Field({ label: "Parent phone", name: "parentPhone", placeholder: "10-digit number" })}
          </div>

          <h3 className="form-section">Set a password</h3>
          <div className="form-grid">
            {Field({ label: "Password", name: "password", type: "password" })}
            {Field({ label: "Confirm password", name: "confirm", type: "password" })}
          </div>

          <label className="check">
            <input type="checkbox" name="agree" checked={form.agree} onChange={update} />
            <span>
              I agree to the <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.
            </span>
          </label>
          {errors.agree && <span className="error">{errors.agree}</span>}

          <div className="row">
            <button className="btn" type="submit">Register</button>
            <Link to="/classes" className="btn btn-outline">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}