import { useState } from "react";
import { validateStudent } from "../utils/validation";

export default function LoginForm({ onLogin }) {
  const [usn, setUsn] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = () => {
    const result = validateStudent(usn, email);

    if (result === "success") {
      setMsg("✅ Login Successful");
      onLogin(usn); // Call the onLogin prop with the student's USN
    } else {
      setMsg("❌ " + result);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>CampusVoice Login 🎓</h2>

      <input
        type="text"
        placeholder="Enter USN"
        value={usn}
        onChange={(e) => setUsn(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter College Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>{msg}</p>
    </div>
  );
}