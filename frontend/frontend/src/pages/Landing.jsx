import { Link } from "react-router-dom";

const features = [
  { icon: "🎥", title: "Live classes", text: "Join interactive video classes from your phone or laptop." },
  { icon: "👩‍🏫", title: "Expert teachers", text: "Learn from teachers who know their subject well." },
  { icon: "💳", title: "Easy payments", text: "Pay fees online with UPI, cards or netbanking." },
  { icon: "📅", title: "Class schedule", text: "See upcoming classes and past attendance in one place." },
];

const steps = [
  { n: "1", title: "Create an account", text: "Sign up as a student in a minute." },
  { n: "2", title: "Choose a course", text: "Browse courses and pick the one you need." },
  { n: "3", title: "Pay the fee", text: "Pay securely online." },
  { n: "4", title: "Join live", text: "Open your class and start learning." },
    { n: "5", title: "Recordings", text: "Access class recordings anytime." },
];

export default function Landing() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Learn live. Learn better.</h1>
        <p>Online tuition classes with real teachers, live video and simple fee payment, all in one app.</p>
        <div className="row" style={{ marginTop: 0 }}>
          <Link to="/signup" className="btn">Get started</Link>
          <Link to="/classes" className="btn btn-outline" style={{ background: "#fff" }}>Browse courses</Link>
        </div>
      </section>

      <h2>Why choose us</h2>
      <div className="grid" style={{ marginBottom: 32 }}>
        {features.map((f) => (
          <div key={f.title} className="card feature">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p style={{ margin: 0, color: "var(--text-soft)" }}>{f.text}</p>
          </div>
        ))}
      </div>

      <h2>How it works</h2>
      <div className="grid" style={{ marginBottom: 32 }}>
        {steps.map((s) => (
          <div key={s.n} className="card">
            <div className="step-num">{s.n}</div>
            <h3>{s.title}</h3>
            <p style={{ margin: 0, color: "var(--text-soft)" }}>{s.text}</p>
          </div>
        ))}
      </div>

      <section className="cta">
        <h2 style={{ color: "#fff", margin: 0 }}>Ready to start learning?</h2>
        <Link to="/signup" className="btn">Create free account</Link>
      </section>
    </div>
  );
}