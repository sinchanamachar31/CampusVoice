import { useState, useEffect } from "react";
import ComplaintForm from "../components/ComplaintForm";
import Profile from "./Profile";

export default function StudentDashboard({ usn, onLogout }) {
  const [complaints, setComplaints] = useState([]);
  const [view, setView] = useState("home");

  // Load complaints after refresh
  useEffect(() => {
    const savedComplaints =
      localStorage.getItem(`complaints_${usn}`);

    if (savedComplaints) {
      setComplaints(JSON.parse(savedComplaints));
    }
  }, [usn]);

  // Add new complaint
  const addComplaint = (newComplaint) => {
    const updatedComplaints = [
      ...complaints,
      newComplaint
    ];

    setComplaints(updatedComplaints);

    localStorage.setItem(
      `complaints_${usn}`,
      JSON.stringify(updatedComplaints)
    );
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#1e3a8a",
          color: "white",
          padding: "20px",
          minHeight: "100vh"
        }}
      >
        <h2>☰ Menu</h2>

        <p
          style={{ cursor: "pointer" }}
          onClick={() => setView("profile")}
        >
          Profile
        </p>

        <p
          style={{ cursor: "pointer" }}
          onClick={() => setView("my")}
        >
          My Complaints
        </p>

        <p>Notifications</p>
        <p>About JNNCE</p>
        <p>Profile</p>

        <br />

        <button onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ padding: "30px", flex: 1 }}>
        <h1>Welcome {usn} 🎓</h1>

        {view === "home" && (
          <ComplaintForm
            usn={usn}
            addComplaint={addComplaint}
          />
        )}

        {view === "profile" && (
          <Profile usn={usn} />
        )}

        {view === "my" && (
          <div>
            <h2>My Complaints 📋</h2>

            <p>
              Total Complaints:{" "}
              {complaints.length}
            </p>

            {complaints.length === 0 ? (
              <p>No complaints raised yet.</p>
            ) : (
              complaints.map((c, index) => (
                <div
                  key={index}
                  style={{
                    border: "1px solid gray",
                    padding: "12px",
                    marginBottom: "12px",
                    borderRadius: "8px"
                  }}
                >
                  <p>
                    <b>Department:</b>{" "}
                    {c.department}
                  </p>

                  <p>
                    <b>Category:</b>{" "}
                    {c.category}
                  </p>

                  <p>
                    <b>Description:</b>{" "}
                    {c.description}
                  </p>
                  {c.mediaUrl && c.mediaType.startsWith("image") && (
  <img
    src={c.mediaUrl}
    alt="proof"
    width="220"
  />
)}

{c.mediaUrl && c.mediaType.startsWith("video") && (
  <video width="250" controls>
    <source src={c.mediaUrl} type={c.mediaType} />
  </video>
)}

                  <p>
                    <b>Status:</b>{" "}
                    {c.status}
                  </p>

                  <p>
                    <b>Time:</b> {c.time}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}