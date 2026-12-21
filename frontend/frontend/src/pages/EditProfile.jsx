import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyUser } from "../data/dummyUser";

export default function EditProfile() {
  const navigate = useNavigate();
  const [name, setName] = useState(dummyUser.name);
  const [phone, setPhone] = useState("");

  const submit = (e) => {
    e.preventDefault();
    alert("Profile saved");
    navigate("/profile");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Edit profile</h2>
        <form onSubmit={submit} className="form">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
          <label>Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit number" />
          <button className="btn" type="submit">Save</button>
        </form>
      </div>
    </div>
  );
}