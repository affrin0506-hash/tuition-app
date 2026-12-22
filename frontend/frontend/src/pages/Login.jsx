import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setLoggedIn, setRole as saveRole } from "../data/session";
export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.password) e.password = "Password is required.";
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    // TODO: call the login API here when the backend is connected.
    // Demo: go to the dashboard. Change role in data/dummyUser.js to preview each side.
    
        setLoggedIn(true);
saveRole(role);
    navigate("/");

  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 460, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center" }}>Welcome back</h2>
        <p style={{ textAlign: "center", color: "var(--text-soft)", marginTop: 0 }}>
          Login to continue learning
        </p>

        <div className="tabs">
          <button
            type="button"
            className={role === "student" ? "tab active" : "tab"}
            onClick={() => setRole("student")}
          >
            🎓 Student
          </button>
          <button
            type="button"
            className={role === "teacher" ? "tab active" : "tab"}
            onClick={() => setRole("teacher")}
          >
            👩‍🏫 Teacher
          </button>
        </div>

        <form onSubmit={submit} noValidate>
          <div className="field" style={{ marginBottom: 14 }}>
            <label>{role === "student" ? "Student email" : "Teacher email"}</label>
            <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="field">
            <label>Password</label>
            <div className="pw-wrap">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={update}
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <label className="remember">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Password reset coming soon"); }}>
              Forgot password?
            </a>
          </div>

          <button className="btn" type="submit" style={{ width: "100%", marginTop: 18 }}>
            Login as {role === "student" ? "Student" : "Teacher"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginBottom: 0 }}>
          New here? <Link to="/register">Create a student account</Link>
        </p>
      </div>
    </div>
  );
}