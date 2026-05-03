import { useState } from "react";

export default function ComplaintForm({ usn, addComplaint }) {
  const [department, setDepartment] = useState("");
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [description, setDescription] = useState("");
  const [media, setMedia] = useState(null);

  const [verified, setVerified] = useState(false);
  const [msg, setMsg] = useState("");

  const finalCategory =
    category === "Other" ? customCategory : category;

  const handleVerify = () => {
    if (!department || !finalCategory || !description) {
      setMsg("❌ Fill all required fields");
      return;
    }

    // Media mandatory except Teaching
    if (
      finalCategory !== "Teaching" &&
      !media
    ) {
      setMsg(
        "❌ Upload image/video is mandatory for this category"
      );
      return;
    }

    const confirmBox = window.confirm(
      "Verify complaint details once again.\nOK = YES / Cancel = NO"
    );

    if (confirmBox) {
      setVerified(true);
      setMsg("✅ Verified. Ready to submit.");
    } else {
      setVerified(false);
      setMsg("⚠️ Verification cancelled.");
    }
  };

  const handleSubmit = () => {
    const complaint = {
      usn,
      department,
      category: finalCategory,
      description,
      mediaUrl: media
        ? URL.createObjectURL(media)
        : null,
      mediaType: media
        ? media.type
        : null,
      status: "Your complaint has been submitted and we will let you know once it's reviewed. Thank you for your patience.",
      time: new Date().toLocaleString()
    };

    addComplaint(complaint);

    setMsg("🎉 Complaint Submitted Successfully");

    setDepartment("");
    setCategory("");
    setCustomCategory("");
    setDescription("");
    setMedia(null);
    setVerified(false);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Raise Complaint 📝</h2>

      <select
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      >
        <option value="">Select Department</option>
        <option>CSE</option>
        <option>ISE</option>
        <option>ECE</option>
        <option>EEE</option>
        <option>ME</option>
        <option>CIVIL</option>
        <option>BCA</option>
        <option>MBA</option>
        <option>ET</option>
        <option>AIML</option>
        <option>ROBOTICS</option>
      </select>

      <br /><br />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="">Select Category</option>
        <option>Infrastructure</option>
        <option>Teaching</option>
        <option>WiFi</option>
        <option>Cleanliness</option>
        <option>Hostel</option>
        <option>Other</option>
      </select>

      <br /><br />

      {category === "Other" && (
        <>
          <input
            type="text"
            placeholder="Type Category"
            value={customCategory}
            onChange={(e) =>
              setCustomCategory(e.target.value)
            }
          />
          <br /><br />
        </>
      )}

      <textarea
        rows="5"
        cols="35"
        placeholder="Describe issue"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br /><br />

      <input
        type="file"
        accept="image/*,video/*"
        onChange={(e) =>
          setMedia(e.target.files[0])
        }
      />

      <br /><br />

      {!verified && (
        <button onClick={handleVerify}>
          Verify Complaint
        </button>
      )}

      <br /><br />

      {verified && (
        <button onClick={handleSubmit}>
          Submit Complaint
        </button>
      )}

      <p>{msg}</p>
    </div>
  );
}