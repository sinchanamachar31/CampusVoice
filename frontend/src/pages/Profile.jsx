import { useState, useEffect } from "react";

export default function Profile({ usn }) {
  const [photo, setPhoto] = useState(null);
  const [about, setAbout] = useState("");
  const [year, setYear] = useState("");
  const [department, setDepartment] = useState("");
  const [interest, setInterest] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(
      `profile_${usn}`
    );

    if (saved) {
      const data = JSON.parse(saved);

      setPhoto(data.photo);
      setAbout(data.about);
      setYear(data.year);
      setDepartment(data.department);
      setInterest(data.interest);
    }
  }, [usn]);

  const handleSave = () => {
    const profileData = {
      photo,
      about,
      year,
      department,
      interest
    };

    localStorage.setItem(
      `profile_${usn}`,
      JSON.stringify(profileData)
    );

    alert("Profile Saved Successfully 😊");
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <h2>My Profile 👤</h2>

      {photo && (
        <img
          src={photo}
          alt="profile"
          width="120"
          height="120"
          style={{
            borderRadius: "50%",
            objectFit: "cover"
          }}
        />
      )}

      <br /><br />

      <input
        type="file"
        accept="image/*"
        onChange={handlePhoto}
      />

      <br /><br />

      <textarea
        rows="3"
        cols="35"
        placeholder="About you..."
        value={about}
        onChange={(e) =>
          setAbout(e.target.value)
        }
      />

      <br /><br />

      <select
        value={year}
        onChange={(e) =>
          setYear(e.target.value)
        }
      >
        <option value="">Select Year</option>
        <option>1st Year</option>
        <option>2nd Year</option>
        <option>3rd Year</option>
        <option>4th Year</option>
      </select>

      <br /><br />

      <select
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      >
        <option value="">Department</option>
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

      <input
        type="text"
        placeholder="Interested Fields"
        value={interest}
        onChange={(e) =>
          setInterest(e.target.value)
        }
      />

      <br /><br />

      <button onClick={handleSave}>
        Save Profile
      </button>

      <hr />

      <h3>Preview</h3>

      <p>
        {year} | {department} | {interest}
      </p>

      <p>{about}</p>
    </div>
  );
}