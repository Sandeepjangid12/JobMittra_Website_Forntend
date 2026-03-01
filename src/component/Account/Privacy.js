import React, { useState } from "react";
import "./privacy.css";
import Dashnav from "../Dashboard/Dashnav";



const Privacy = () => {
  const [visibility, setVisibility] = useState("public");
  const [resumeVisibility, setResumeVisibility] = useState("recruiters");
  const [emailPref, setEmailPref] = useState(true);

  return (
    <>
    <Dashnav/>
         <div className=" container col-md-12 ">
           <div className=" row  ">

    <div className="privacy-container shadow-sm job-card  mt-4">
      <header className="privacy-header">
        <h2>🔒 Privacy Center</h2>
        <p>
          Manage your data, control visibility, and choose how recruiters see
          your profile.
        </p>
      </header>

      <div className="privacy-section">
        <h3>👤 Profile Visibility</h3>
        <p>Choose who can view your profile and details:</p> 
        <div className="options">
          <label>
            <input
              type="radio"
              value="public"
              checked={visibility === "public"}
              onChange={() => setVisibility("public")}
            />
            Public (Visible to everyone)
          </label>
          <label>
            <input
              type="radio"
              value="recruiters"
              checked={visibility === "recruiters"}
              onChange={() => setVisibility("recruiters")}
            />
            Only Recruiters
          </label>
          <label>
            <input
              type="radio"
              value="private"
              checked={visibility === "private"}
              onChange={() => setVisibility("private")}
            />
            Private (Only you)
          </label>
        </div>
      </div>

      <div className="privacy-section">
        <h3>📄 Resume & Documents</h3>
        <p>Control who can access your uploaded CV and certificates:</p>
        <select
          value={resumeVisibility}
          onChange={(e) => setResumeVisibility(e.target.value)}
        >
          <option value="public">Public</option>
          <option value="recruiters">Only Recruiters</option>
          <option value="private">Private (Only you)</option>
        </select>
      </div>

      <div className="privacy-section">
        <h3>📧 Email & Notification Preferences</h3>
        <label>
          <input
            type="checkbox"
            checked={emailPref}
            onChange={() => setEmailPref(!emailPref)}
          />
          Receive job alerts & recruiter messages
        </label>
      </div>

   <div className="privacy-section container my-4 p-4 border rounded bg-light">
  <h3 className="mb-3 text-danger text-center text-md-start">
    ⚠️ Data & Account Control
  </h3>

  <div className="d-flex flex-column flex-md-row justify-content-md-start justify-content-center align-items-center gap-3">
    <button className="btn btn-outline-primary d-flex align-items-center gap-2">
      <i className="fa-solid fa-download"></i>
      <span>Download My Data</span>
    </button>

    <button className="btn btn-outline-danger d-flex align-items-center gap-2">
      <i className="fa-solid fa-trash"></i>
      <span>Delete My Account</span>
    </button>
  </div>
</div>

    </div>
    </div></div>
</>
  );
};

export default Privacy;
