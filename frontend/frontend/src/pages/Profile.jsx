import { Link } from "react-router-dom";
import { dummyUser as user } from "../data/dummyUser";

export default function Profile() {
  return (
    <div className="container">
      <div className="card">
        <h2>Profile</h2>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Role: <span className="badge">{user.role}</span></p>
        <Link to="/profile/edit" className="btn">Edit profile</Link>
      </div>
    </div>
  );
}