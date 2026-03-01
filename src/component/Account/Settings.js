import React, { useState, useEffect } from "react";
import "./settings.css";
import { FaUser, FaLock } from "react-icons/fa";
import Dashnav from "../Dashboard/Dashnav";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("account");

  // ✅ Get user from localStorage
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    const handleStorage = () => {
      const updated = localStorage.getItem("user");
      setUser(updated ? JSON.parse(updated) : {});
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // ✅ Password form state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Password change handler
const handlePasswordChange = async (e) => {
  e.preventDefault();

  if (!oldPassword || !newPassword || !confirmPassword) {
    alert("❌ Please fill all fields");
    return;
  }
  if (newPassword !== confirmPassword) {
    alert("❌ New passwords do not match");
    return;
  }

  if (!user?.access_token) {
    alert("❌ No access token found, please login again");
    return;
  }

  setLoading(true);

  try {
    const payload = {
      old_password: oldPassword,
      new_password: newPassword,
      confirm_password: confirmPassword,
    };

    console.log("📤 Sending Payload:", payload);
    console.log("🔐 Token:", user.access_token);

    const response = await fetch("http://127.0.0.1:8000/api/change_password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "6tl0PLQ2TKmOtU5jbsUZL3o2sDm1XPMq8y4tIX68cCKGeth2JSdpMvuOJJQx",
        "client_id": "hnHdsFRkb7",
        "client_secret": "TvVgtbqbk6",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    console.log("📥 API Response:", result);

    if (response.ok && result.status === 200) {
      alert("✅ Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      alert(`❌ ${result.message || "Password change failed"}`);
    }
  } catch (err) {
    console.error("❌ Error:", err);
    alert("❌ Server error while changing password");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <Dashnav />
      <div className="settings-container">
        <main className="settings-content container border rounded shadow-m">
          {/* 🔹 Tabs */}
          <div className="settings-nav">
            <div
              className={`nav-item ${activeTab === "account" ? "active" : ""}`}
              onClick={() => setActiveTab("account")}
            >
              <FaUser /> <span>Account</span>
            </div>
            <div
              className={`nav-item ${activeTab === "password" ? "active" : ""}`}
              onClick={() => setActiveTab("password")}
            >
              <FaLock /> <span>Password</span>
            </div>
          </div>

          {/* 🔹 Account Info */}
          {activeTab === "account" && (
            <div className="card">
              <h3>Account Details</h3>
              <p><b>Name:</b> {user.name}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Phone:</b> {user.mobile_no || "Not Available"}</p>
            </div>
          )}

          {/* 🔹 Password Change */}
          {activeTab === "password" && (
            <div className="card">
              <h3>Change Password</h3>
              <form onSubmit={handlePasswordChange} className="password-form">
                <label>Old Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter your old password"
                  required
                />

                <label>New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                />

                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Changing..." : "Change Password"}
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Settings;
