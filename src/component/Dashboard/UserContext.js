// src/components/Dashboard/UserContext.js
import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // ✅ Default profile values
  const defaultProfile = {
    name: "",
    email: "",
    phone: "",
    age: "",
    location: "",
    skills: "",
    experience: "",
    education: "",
    jobType: "Full-time",
    preferredLocation: "",
    expectedSalary: "",
    language: "English",
    profilePic: "",
    resume: null,
    resumeUrl: "",
  };

  // Load profile from localStorage OR default
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("profile");
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  // Save to localStorage whenever profile updates
  useEffect(() => {
    if (profile) {
      localStorage.setItem("profile", JSON.stringify(profile));
    }
  }, [profile]);

  return (
    <UserContext.Provider value={{ profile, setProfile }}>
      {children}
    </UserContext.Provider>
  );
};