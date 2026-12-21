import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/terms">Terms</Link>
      <Link to="/privacy">Privacy Policy</Link>
      <Link to="/refund">Refund Policy</Link>
    </footer>
  );
}