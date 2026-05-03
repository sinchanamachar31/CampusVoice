import { useState } from "react";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      {user ? (
        <StudentDashboard
          usn={user}
          onLogout={() => setUser(null)}
        />
      ) : (
        <Login onLogin={setUser} />
      )}
    </>
  );
}