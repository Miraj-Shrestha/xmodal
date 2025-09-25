import { useState } from "react";

export default function UserForm({ onSubmit }){
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !email || !phone || !dob) {
      return;
    }

    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    const today = new Date();
    const inputDate = new Date(dob);
    if (inputDate > today) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    onSubmit();
    setUsername("");
    setEmail("");
    setPhone("");
    setDob("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Fill Details</h2>
      <div>
        <label>Username:</label>
        <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
      </div>
      <div>
        <label>Email Address:</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <label>Phone Number:</label>
        <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <div>
        <label>Date of Birth:</label>
        <input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
      </div>
      <button type="submit" className="submit-button">Submit</button>
    </form>
  );
}