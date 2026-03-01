import "./profile.css";
import { RxCross2 } from "react-icons/rx";
import { IoRemoveCircle } from "react-icons/io5";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Modal, Button, Form } from "react-bootstrap";
import Dashnav from "../Dashboard/Dashnav";
import { useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";
import imageCompression from "browser-image-compression";
import Education from "./section/Education";
import Experience from "./section/Experience";
import Certificate from "./section/Certificate";
import Project from "./section/Project";
import Prosetting from "./section/Prosetting";

export default function Profile() {

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    // -------- Required fields check (pehle yahi chalega) --------
    if (!profile.name) {
      alert("Name is required!");
      return;
    }
    if (!profile.email) {
      alert("Email is required!");
      return;
    }
    if (!profile.mobile_no) {
      alert("Phone number is required!");
      return;
    }
    if (!profile.dob) {
      alert("Date of Birth is required!");
      return;
    }
    if (!profile.gender) {
      alert("Gender is required!");
      return;
    }
    if (!profile.coverLetter) {
      alert("Cover Letter is required!");
      return;
    }
    // --------- validation complete ----------

    try {
      // convert profile data into query params
      const queryParams = new URLSearchParams({
        id: user.id,
        name: profile.name,
        email: profile.email,
        mobile_no: profile.mobile_no,
      }).toString();

      const response = await fetch(
        `https://laravelapi.modevcloud.com/public/api/edituser?${queryParams}`,
        {
          method: "GET",
          headers: {
            "Accept": "application/json",
            "Authorization": "6tl0PLQ2TKmOtU5jbsUZL3o2sDm1XPMq8y4tIX68cCKGeth2JSdpMvuOJJQx",
            "Client-ID": "hnHdsFRkb7",
            "Client-Secret": "TvVgtbqbk6",
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        alert("Profile updated successfully!");

        // Update user state + localStorage with latest info
        const updatedUser = {
          ...user,
          id: profile.id,
          name: profile.name,
          email: profile.email,
          mobile_no: profile.mobile_no,
        };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        setActiveTab("About");
      } else {
        alert(data.message || "Failed to update profile. Try again.");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Something went wrong!");
    }
  };

  const [resume, setResume] = useState(null);

  // Load resume from localStorage on mount
  useEffect(() => {
    const savedResume = localStorage.getItem("resume");
    if (savedResume) {
      setResume(JSON.parse(savedResume));
    }
  }, []);

  const handleResume = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Optional: limit size
    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const fileData = {
        name: file.name,
        url: reader.result,
      };
      setResume(fileData);
      localStorage.setItem("resume", JSON.stringify(fileData)); // Save to localStorage
    };
    reader.readAsDataURL(file);
  };

  const removeResume = () => {
    setResume(null);
    localStorage.removeItem("resume"); // Remove from localStorage
  };


  // On login / component mount
  useEffect(() => {
    if (user) {
      setProfile((prev) => ({
        ...prev,               // baki fields preserve
        id: user.id,           // add id
        name: user.name || "",
        email: user.email || "",
        mobile_no: user.mobile_no || "",
        aboutMe: user.aboutMe || prev.aboutMe || "",
        location: user.location || prev.location || "",
        dob: user.dob || prev.dob || "",
        gender: user.gender || prev.gender || "",
        currentJobTitle: user.currentJobTitle || prev.currentJobTitle || "",
        currentCompany: user.currentCompany || prev.currentCompany || "",
        noticePeriod: user.noticePeriod || prev.noticePeriod || "",
        skills: user.skills || prev.skills || "",
        coverLetter: user.coverLetter || prev.coverLetter || "",
        jobType: user.jobType || prev.jobType || "",
        preferredLocation: user.preferredLocation || prev.preferredLocation || "",
        expectedSalary: user.expectedSalary || prev.expectedSalary || "",
        relocate: user.relocate || prev.relocate || "",
        workMode: user.workMode || prev.workMode || "",
        privacy: user.privacy || prev.privacy || "",
      }));
    }
  }, [user]);


  // Handle input change
  const handleChange = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const userId = storedUser?.id;

    if (storedUser) {
      setProfile({
        name: storedUser.name || "",
        email: storedUser.email || "",
        phone: storedUser.mobile_no || "",
        // other fields if needed
      });
      setUser(storedUser); // optional if you maintain user state
    }
  }, []);

  const location = useLocation();



  // optional: update user if localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem("user");
      setUser(updatedUser ? JSON.parse(updatedUser) : {});
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);


  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);


  const [graduationData, setGraduationData] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("educationData");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.graduation) {
        setGraduationData(parsed.graduation);
      }
    }
  }, []);


  const [profile, setProfile] = useState({
    id: user?.id || "",
    name: user?.name || "",
    email: user?.email || "",
    mobile_no: user?.mobile_no || "",
    aboutMe: user?.aboutMe || "",
    location: user?.location || "",
    dob: user?.dob || "",
    gender: user?.gender || "",
    currentJobTitle: user?.currentJobTitle || "",
    currentCompany: user?.currentCompany || "",
    noticePeriod: user?.noticePeriod || "",
    skills: user?.skills || "",
    coverLetter: user?.coverLetter || "",
    jobType: user?.jobType || "",
    preferredLocation: user?.preferredLocation || "",
    expectedSalary: user?.expectedSalary || "",
    relocate: user?.relocate || "",
    workMode: user?.workMode || "",
    privacy: user?.privacy || "",
  });

  const handleRemoveCoverPic = () => {
    const updatedProfile = { ...profile, coverPic: null };
    localStorage.removeItem("coverPic");   // 👈 add this
    saveProfile(updatedProfile);
  };

  const handleRemoveProfilePic = () => {
    const updatedProfile = { ...profile, profilePic: null };
    localStorage.removeItem("profilePic"); // 👈 add this
    saveProfile(updatedProfile);
  };
  useEffect(() => {
    const saved = localStorage.getItem("profileData");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  // ✅ Save whenever profile updates
  const saveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem("profileData", JSON.stringify(updatedProfile));
  };
  const [activeTab, setActiveTab] = useState("About");

  // ---------------- EXPERIENCE STATE ----------------
  const [experiences, setExperiences] = useState([]);
  const [expShow, setExpShow] = useState(false);
  const [expForm, setExpForm] = useState({
    title: "",
    company: "",
    employmentType: "",
    currentlyWorking: false,
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    location: "",
    locationType: "",
    description: "",
    profileHeadline: "",
    jobSource: "",
  });
  const [expEditIndex, setExpEditIndex] = useState(null);

  const handleExpAdd = () => {
    setExpForm({
      title: "",
      company: "",
      employmentType: "",
      currentlyWorking: false,
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      location: "",
      locationType: "",
      description: "",
      profileHeadline: "",
      jobSource: "",
    });
    setExpEditIndex(null);
    setExpShow(true);
  };

  const handleExpEdit = (index) => {
    setExpForm(experiences[index]);
    setExpEditIndex(index);
    setExpShow(true);
  };

  const handleExpDelete = (index) => {
    const updated = experiences.filter((_, i) => i !== index);
    setExperiences(updated);
  };

  const handleExpChange = (e) => {
    const { name, value, type, checked } = e.target;
    setExpForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleExpSave = () => {
    if (expEditIndex !== null) {
      const updated = [...experiences];
      updated[expEditIndex] = expForm;
      setExperiences(updated);
    } else {
      setExperiences([...experiences, expForm]);
    }
    setExpShow(false);
    localStorage.setItem("experience", JSON.stringify(experiences));
  };

  // ---------------- EDUCATION STATE ----------------
  const [educationList, setEducationList] = useState([]);
  const [eduShow, setEduShow] = useState(false);
  const [eduEditIndex, setEduEditIndex] = useState(null);
  const [eduForm, setEduForm] = useState({
    school: "",
    degree: "",
    fieldOfStudy: "",
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    grade: "",
    activities: "",
    description: "",
    skills: "",
    media: "",
  });

  const handleEduChange = (e) => setEduForm({ ...eduForm, [e.target.name]: e.target.value });

  const handleEduClose = () => {
    setEduShow(false);
    setEduEditIndex(null);
    setEduForm({
      school: "",
      degree: "",
      fieldOfStudy: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      grade: "",
      activities: "",
      description: "",
      skills: "",
      media: "",
    });
  };

  const handleEduSave = () => {
    let updatedList;
    if (eduEditIndex !== null) {
      const updated = [...educationList];
      updated[eduEditIndex] = eduForm;
      updatedList = updated;
    } else {
      updatedList = [...educationList, eduForm];
    }
    setEducationList(updatedList);
    localStorage.setItem("educationList", JSON.stringify(updatedList));
    handleEduClose();
  };

  const handleEduEdit = (index) => {
    setEduForm(educationList[index]);
    setEduEditIndex(index);
    setEduShow(true);
  };

  const handleEduDelete = (index) => {
    const updated = [...educationList];
    updated.splice(index, 1);
    setEducationList(updated);
    localStorage.setItem("educationList", JSON.stringify(updated));
  };

  // ---------------- SKILLS STATE ----------------
  const [skills, setSkills] = useState(() => JSON.parse(localStorage.getItem("skills")) || []);
  const [skillShow, setSkillShow] = useState(false);
  const [currentSkill, setCurrentSkill] = useState("");
  const [multiSkills, setMultiSkills] = useState([]);
  const [skillEditIndex, setSkillEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const addTempSkill = (skill) => {
    if (!skill.trim() || multiSkills.includes(skill.trim())) return;
    setMultiSkills([...multiSkills, skill.trim()]);
    setCurrentSkill("");
  };

  const handleSkillSave = () => {
    if (skillEditIndex !== null) {
      const updated = [...skills];
      updated[skillEditIndex] = currentSkill.trim();
      setSkills(updated);
      setSkillEditIndex(null);
    } else {
      const newSkills = [...skills, ...multiSkills];
      setSkills(Array.from(new Set(newSkills)));
    }
    setMultiSkills([]);
    setCurrentSkill("");
    setSkillShow(false);
  };

  const handleSkillEdit = (index) => {
    setSkillEditIndex(index);
    setCurrentSkill(skills[index]);
    setSkillShow(true);
  };

  const handleSkillDelete = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleRemoveTempSkill = (index) => {
    setMultiSkills(multiSkills.filter((_, i) => i !== index));
  };

  // ---------------- PROFILE PICS / COVER / RESUME ----------------
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleProfilePic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressedFile = await imageCompression(file, { maxSizeMB: 0.2, maxWidthOrHeight: 400, useWebWorker: true });
      const base64 = await toBase64(compressedFile);
      setProfile((prev) => ({ ...prev, profilePic: base64 }));
      localStorage.setItem("profilePic", base64);
    } catch (err) {
      console.error("Image compression error:", err);
    }
  };

  const handleCoverPic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressedFile = await imageCompression(file, { maxSizeMB: 0.2, maxWidthOrHeight: 1024, useWebWorker: true });
      const base64 = await toBase64(compressedFile);
      setProfile((prev) => ({ ...prev, coverPic: base64 }));
      localStorage.setItem("coverPic", base64);
    } catch (err) {
      console.error("Cover pic compression error:", err);
    }
  };


  // ---------------- PROFILE STRENGTH ----------------
  const calculateProfileStrength = () => {
    let progress = 0;
    if (profile.name) progress += 5;
    if (profile.profilePic) progress += 5;
    if (profile.coverPic) progress += 5;
    if (profile.phone && profile.email) progress += 15;
    if (skills.length > 0) progress += 15;
    if (educationList.length > 0) progress += 15;
    if (experiences.length > 0) progress += 15;
    if (profile.resume) progress += 12;
    if (profile.coverLetter) progress += 13;
    return progress;
  };

  useEffect(() => {
    setProfile((prev) => ({ ...prev, progress: calculateProfileStrength() }));
  }, [
    profile.name,
    profile.profilePic,
    profile.coverPic,
    profile.phone,
    profile.email,
    skills,
    educationList,
    experiences,
    profile.resume,
    profile.coverLetter,
  ]);

  // ---------------- LOCATION TAB ----------------
  useEffect(() => {
    if (location.state?.tab) setActiveTab(location.state.tab);
  }, [location.state]);

  // ---------------- GENERIC CHANGE ----------------


  // ---------------- QUALIFICATIONS ----------------
  const addQualification = () =>
    setProfile((prev) => ({
      ...prev,
      qualifications: [...prev.qualifications, { degree: "", field: "", year: "" }],
    }));
  const updateQualification = (index, key, value) => {
    const newQual = [...profile.qualifications];
    newQual[index][key] = value;
    setProfile((prev) => ({ ...prev, qualifications: newQual }));
  };

  // ---------------- WORK HISTORY ----------------
  const addWork = () =>
    setProfile((prev) => ({
      ...prev,
      workHistory: [...prev.workHistory, { company: "", role: "", from: "", to: "", work: "" }],
    }));
  const updateWork = (index, key, value) => {
    const newWork = [...profile.workHistory];
    newWork[index][key] = value;
    setProfile((prev) => ({ ...prev, workHistory: newWork }));
  };

  // ---------------- LOAD PROFILE ----------------
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    const savedProfilePic = localStorage.getItem("profilePic");
    const savedCoverPic = localStorage.getItem("coverPic");

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);
      setProfile((prev) => ({
        ...prev,
        ...parsedProfile,
        profilePic: savedProfilePic || parsedProfile.profilePic || null,
        coverPic: savedCoverPic || parsedProfile.coverPic || null,
      }));
    }

    const storedExp = localStorage.getItem("experience");
    if (storedExp) setExperiences(JSON.parse(storedExp));

    const storedEdu = localStorage.getItem("educationList");
    if (storedEdu) setEducationList(JSON.parse(storedEdu));

    const storedSkills = localStorage.getItem("skills");
    if (storedSkills) setSkills(JSON.parse(storedSkills));
  }, []);



  return (
    <>



      <Dashnav />

      <div className=" container col-md-12 ">
        <div className=" row  ">
          <div className="profile-layout mt-3">
            <div className="container col-md-12">
              <div className="row">
                {/* LEFT SIDEBAR */}
                <div className="profile-card border mx-3  shadow-m">
                  {/* Cover Pic */}
                  <div className="cover-pic-wrapper">
                    {profile.coverPic ? (
                      <>
                        <img
                          src={profile.coverPic}
                          alt="Cover"
                          className="cover-pic"
                        />
                        <button
                          className="btn btn-danger btn-sm cover-btn"
                          onClick={handleRemoveCoverPic}
                        >
                          <IoRemoveCircle /> Remove Cover
                        </button>
                      </>
                    ) : (
                      <>
                        <label
                          htmlFor="coverPicUpload"
                          className="cover-placeholder"
                        >
                          Add Cover Photo
                        </label>
                        <input
                          type="file"
                          id="coverPicUpload"
                          hidden
                          onChange={handleCoverPic}
                        />
                      </>
                    )}
                  </div>

                  {/* Profile Section */}
                  <div className="d-flex align-items-start mx-5 mt-5 col-md-12">
                    {/* Profile Pic + Progress */}
                    <div
                      className="profile-pic-wrapper d-flex flex-column align-items-center"
                      style={{
                        width: "140px",
                        position: "relative",
                        marginTop: "20px",
                      }}
                    >
                      <div
                        style={{
                          width: "120px",
                          height: "120px",
                          position: "relative",
                        }}
                      >
                        <CircularProgressbar
                          value={profile.progress}
                          strokeWidth={3} // 🔹 thin line like Naukri
                          styles={buildStyles({
                            textSize: "0px",
                            pathColor: " rgb(71, 183, 73)", // 🔸 orange
                            trailColor: "#eee", // light gray background
                            strokeLinecap: "round",

                          })}
                        />


                        {profile.profilePic ? (
                          <>
                            {/* Profile Pic inside circle */}
                            <img
                              src={profile.profilePic}
                              alt="Profile"
                              style={{
                                position: "absolute",
                                top: "10px",
                                left: "10px",
                                width: "100px",
                                height: "100px",
                                borderRadius: "50%",
                                objectFit: "cover",
                              }}
                            />

                            {/* Percentage Badge at bottom-center */}
                            <div
                              style={{
                                position: "absolute",
                                bottom: "-10px", // circle ke neeche
                                left: "50%",

                                transform: "translateX(-50%)",
                                backgroundColor: "#fff",
                                borderRadius: "20px",
                                padding: "1px 5px",
                                fontSize: "13px",
                                fontWeight: "600",
                                color: " rgb(71, 183, 73)",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                              }}
                            >
                              {profile.progress}%
                            </div>

                            {/* Remove Pic Button */}
                            <button
                              className="btn btn-danger btn-sm mt-4"
                              onClick={handleRemoveProfilePic}
                            >
                              <IoRemoveCircle /> Remove Pic
                            </button>
                          </>
                        ) : (
                          <>
                            {/* Default Placeholder with upload option */}
                            <label
                              htmlFor="profilePicUpload"
                              style={{
                                position: "absolute",
                                top: "10px",
                                left: "10px",
                                width: "100px",
                                height: "100px",
                                borderRadius: "50%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                backgroundColor: "#ccc",
                                cursor: "pointer",
                              }}
                            >
                              P
                            </label>
                            <input
                              type="file"
                              id="profilePicUpload"
                              hidden
                              onChange={handleProfilePic}
                            />

                            {/* Percentage Badge at bottom-center */}
                            <div
                              style={{
                                position: "absolute",
                                bottom: "-18px",
                                left: "50%",
                                transform: "translateX(-50%)",
                                backgroundColor: "#fff",
                                borderRadius: "20px",
                                padding: "2px 12px",
                                fontSize: "13px",
                                fontWeight: "600",
                                color: "#f5a623",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                              }}
                            >
                              {profile.progress}%
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Right Side Profile Info */}
                    <div
                      className="profile-header ms-4 p-3 bg-white rounded shadow-sm"
                      style={{ flex: 0.8 }}
                    >
                      {/* Name */}
                      <div className="d-flex align-items-center mb-1">
                        <h5
                          className="fw-bold mb-0 text-capitalize"
                          style={{ fontSize: "20px", }}
                        >
                          <div className="ms-0">
                            {user?.name || "Your Name"}

                          </div>

                        </h5>




                        {/* <i
                      className="fas fa-pen ms-2 text-muted"
                      style={{ cursor: "pointer", fontSize: "14px" }}
                    ></i> */}
                      </div>

                      {/* Degree + College */}
                      {graduationData && graduationData.courseGrad ? (
                        <>
                          {/* Degree / Course */}
                          <p
                            className="fw-bold mb-0"
                            style={{ fontSize: "16px", color: "#253c69" }}
                          >
                            {graduationData?.courseGrad || "B.Tech/B.E"}
                          </p>

                          {/* University */}
                          <p
                            className="fw-normal text-muted mb-3"
                            style={{ fontSize: "14px" }}
                          >
                            {graduationData?.universityGrad ||
                              ""}
                          </p>
                        </>
                      ) : (
                        <>
                          {/* Fallback values */}
                          <p
                            className="fw-bold mb-0"
                            style={{ fontSize: "16px", color: "#253c69" }}
                          >
                            B.Tech/B.E
                          </p>
                          <p
                            className="fw-normal text-muted mb-3"
                            style={{ fontSize: "14px" }}
                          >
                            {/* Rajasthan Technical University | Kota Rajasthan */}
                          </p>
                        </>
                      )}

                      {/* Horizontal line */}
                      <div
                        style={{ borderTop: "1px solid #e5e5e5", margin: "1rem 0" }}
                      ></div>

                      {/* Details Grid */}
                      <div className="d-flex">
                        {/* Left section */}
                        <div style={{ flex: 1 }}>
                          <p className="mb-2">
                            <i className="fas fa-map-marker-alt me-2 text-muted"></i>
                            {profile.location}
                          </p>
                          <p className="mb-2">
                            <i className="fas fa-venus-mars me-2 text-muted"></i>
                            {profile.gender}
                          </p>
                          <p className="mb-0">
                            <i className="fas fa-calendar-alt me-2 text-muted"></i>
                            {profile.dob}
                          </p>
                        </div>

                        {/* Right section */}
                        <div
                          style={{
                            flex: 3,
                            borderLeft: "1px solid #e5e5e5",
                            paddingLeft: "1.5rem",
                          }}
                        >
                          <p className="mb-2 d-flex align-items-center">
                            <i className="fas fa-phone me-2 text-muted"></i>
                            <p> {user?.mobile_no || "Not available"}</p>
                            {/* <i
                          className="fas fa-check-circle text-success ms-2"
                          style={{ fontSize: "14px" }}
                        ></i> */}
                          </p>
                          <p className="mb-0 d-flex align-items-center">
                            <i className="fas fa-envelope me-2 text-muted"></i>
                            {user?.email || "your.email@example.com"}
                            {/* <i
                          className="fas fa-check-circle text-success ms-2"
                          style={{ fontSize: "14px" }}
                        ></i> */}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className="d-flex flex-column align-items-center justify-content-center p-3 mt-4"
                      style={{
                        border: "2px dashed gray",
                        borderRadius: "10px",
                        height: "10rem",
                        width: "20rem",
                        position: "relative",
                      }}
                    >
                      {resume ? (
                        <div className="text-center">
                          <p className="mb-2 fw-bold text-success">
                            <i className="fas fa-file-pdf me-2"></i>
                            Resume:{" "}
                            <a href={resume.url} target="_blank" rel="noopener noreferrer">
                              View Resume
                            </a>
                          </p>
                          <button
                            onClick={removeResume}
                            style={{
                              border: "none",
                              background: "transparent",
                              color: "red",
                              fontSize: "20px",
                              cursor: "pointer",
                            }}
                            title="Remove Resume"
                          >
                            <RxCross2 />
                          </button>
                        </div>
                      ) : (
                        <label
                          className="btn px-4 py-2 mb-2"
                          htmlFor="resumeUploadInput"
                          style={{
                            borderRadius: "12px",
                            color: "#fff",
                            backgroundColor: "#253c69",
                            borderColor: "white",
                            padding: "8px 20px",
                            fontWeight: "600",
                            cursor: "pointer",
                          }}
                        >
                          Upload Resume
                          <input
                            type="file"
                            id="resumeUploadInput"
                            hidden
                            onChange={handleResume}
                            accept=".doc, .docx, .rtf, .pdf"
                          />
                        </label>
                      )}

                      <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                        Supported formats: doc, docx, rtf, pdf, up to 2MB
                      </p>
                    </div>
                  </div>
                </div>

                {/* Resume */}

                {/* RIGHT MAIN CONTENT */}
                <div className="main-content container my-4 mx-3 border shadow-m col-md-12">
                  {/* Tabs */}
                  <div className="container ">
                    <div className="row">
                      {/* Tabs Buttons */}


                      <div className="tabs">
                        <button
                          className={activeTab === "About" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("About")}
                        >
                          About Me
                        </button>

                        <button
                          className={activeTab === "Experience" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Experience")}
                        >
                          Experience
                        </button>

                        <button
                          className={activeTab === "Education" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Education")}
                        >
                          Education
                        </button>

                        <button
                          className={activeTab === "Skils" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Skils")}
                        >
                          Skills
                        </button>

                        {/* <button
                          className={activeTab === "Cover Letter" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Cover Letter")}
                        >
                          Cover Letter
                        </button> */}



                        {/* New Tabs */}
                        <button
                          className={activeTab === "Certificate" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Certificate")}
                        >
                          Certificate
                        </button>

                        <button
                          className={activeTab === "Project" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Project")}
                        >
                          Project
                        </button>
                        {/* 
                        <button
                          className={activeTab === "Internship" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Internship")}
                        >
                          Internship
                        </button> */}

                        <button
                          className={activeTab === "Settings" ? "tab active" : "tab"}
                          onClick={() => setActiveTab("Settings")}
                        >
                          Edit Profile
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* About Tab */}
                  {activeTab === "About" && (
                    <div className="tab-content">
                      <div className="container ">
                        {/* <h5 className="mt-2 profile-title">{profile.name}</h5> */}

                        <div className="detail-box container my-1 py-2  border   ">
                          <p className="label">About Me</p>
                          <p className="value">{profile.aboutMe}</p>
                        </div>

                        <div className="profile-details py-4 mx-3">
                          <div className="detail-box">
                            <p className="label">Email</p>
                            {user?.email || "your.email@example.com"}
                          </div>

                          <div className="detail-box">
                            <p className="label">Phone</p>
                            <p> {user.mobile_no || "Not available"}</p>
                          </div>

                          <div className="detail-box">
                            <p className="label">Location</p>
                            <p className="value">{profile.location}</p>
                          </div>

                          <div className="detail-box">
                            <p className="label">Current Job Title</p>
                            <p className="value">{profile.currentJobTitle}</p>
                          </div>

                          <div className="detail-box">
                            <p className="label">Current Company</p>
                            <p className="value">{profile.currentCompany}</p>
                          </div>

                          <div className="detail-box">
                            <p className="label">Notice Period</p>
                            <p className="value">{profile.noticePeriod}</p>
                          </div>

                          <div className="detail-box">
                            <p className="label">Skills</p>

                            {profile.skills && profile.skills.split(",").length > 0 && (
                              <div className="d-flex flex-wrap gap-2 my-2">
                                {profile.skills.split(",").map((skill, index) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 rounded-pill m-1 btn btn-outline-secondary btn-sm"
                                    style={{
                                      backgroundColor: "#f1f3f4",
                                      fontSize: "13px",
                                      fontWeight: 500,
                                      color: "#333",
                                      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                                      display: "inline-block",
                                    }}
                                  >
                                    {skill.trim()}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "Experience" && (
                    <>
                      <Experience />
                    </>
                  )}


                  {activeTab === "Education" && (
                    <>
                      {/* Education Section */}

                      <Education />
                    </>
                  )}

                  {activeTab === "Skils" && (
                    <>
                      <div className="container my-3 mx-3 border rounded col-sm-8  p-3">
                        {/* Skills content */}
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h6>Skills</h6>
                          <Button
                            style={{ backgroundColor: "#253c69", color: "white" }}
                            size="sm"
                            onClick={() => {
                              setSkillEditIndex(null);
                              setCurrentSkill("");
                              setMultiSkills([]); // clear temp skills
                              setSkillShow(true);
                            }}
                          >
                            + Add Skill
                          </Button>
                        </div>

                        {skills.length === 0 ? (
                          <p className="text-muted">No skills added yet.</p>
                        ) : (
                          <div className="d-flex flex-wrap gap-2">
                            {skills.map((s, i) => (
                              <span
                                key={i}
                                className="m-1 btn btn-outline-secondary btn-sm "
                                style={{
                                  fontSize: "0.9rem",
                                }}
                              >
                                {s}
                                <button
                                  type="button"
                                  className="btn btn-sm ms-1 p-0 px-1"
                                  onClick={() => handleSkillDelete(i)}
                                  style={{ color: "black" }} // text color black
                                >
                                  X
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Skills Modal */}
                      <Modal
                        show={skillShow}
                        onHide={() => setSkillShow(false)}
                        centered
                      >
                        <Modal.Header closeButton>
                          <Modal.Title>
                            {skillEditIndex !== null ? "Edit Skill" : "Add Skills"}
                          </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                          <Form
                            onSubmit={(e) => {
                              e.preventDefault();
                              addTempSkill(currentSkill);
                            }}
                          >
                            <Form.Group>
                              <Form.Label>Skill*</Form.Label>
                              <Form.Control
                                type="text"
                                placeholder="Type skill and press Enter"
                                value={currentSkill}
                                onChange={(e) => setCurrentSkill(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    addTempSkill(currentSkill);
                                  }
                                }}
                              />
                            </Form.Group>
                          </Form>

                          {/* Temporary Skills */}
                          {multiSkills.length > 0 && (
                            <div className="mt-2 d-flex flex-wrap gap-2">
                              {multiSkills.map((s, i) => (
                                <span key={i} className="badge bg-info text-dark">
                                  {s}
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-light ms-1"
                                    onClick={() => handleRemoveTempSkill(i)}
                                  ></button>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Suggested Skills */}
                          <div className="mt-3">
                            <p className="fw-bold mb-1">Suggested skills</p>
                            {[
                              "Engineering",
                              "Marketing",
                              "Training",
                              "Strategy",
                              "Analytical Skills",
                              "Finance",
                              "Design",
                              "Excel",
                              "Customer Service",
                            ].map((s, i) => (
                              <Button
                                key={i}
                                variant="outline-secondary"
                                size="sm"
                                className="m-1"
                                onClick={() => addTempSkill(s)}
                              >
                                {s}
                              </Button>
                            ))}
                          </div>
                        </Modal.Body>
                        <Modal.Footer>
                          <Button
                            variant="secondary"
                            onClick={() => setSkillShow(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            style={{ backgroundColor: "#253c69", color: "white" }}
                            onClick={handleSkillSave}
                          >
                            Save
                          </Button>
                        </Modal.Footer>
                      </Modal>
                    </>
                  )}

                  {/* {activeTab === "Cover Letter" && (
                    <div>
                      <div className=" container border py-3  my-4 col-md-12">
                        <h5 className=" py-1 ">Cover Letter :</h5>
                        <p>{profile.coverLetter}</p>

                        <div className="profile-details">
                          <div className="detail-box">
                            <p className="label">Job Type</p>
                            <p className="value">{profile.jobType}</p>
                          </div>
                          <div className="detail-box">
                            <p className="label">Preferred Location</p>
                            <p className="value">{profile.preferredLocation}</p>
                          </div>
                          <div className="detail-box">
                            <p className="label">Expected Salary</p>
                            <p className="value">{profile.expectedSalary}</p>
                          </div>
                          <div className="detail-box">
                            <p className="label">Willing to Relocate</p>
                            <p className="value">{profile.relocate}</p>
                          </div>
                          <div className="detail-box">
                            <p className="label">Work Mode</p>
                            <p className="value">{profile.workMode}</p>
                          </div>
                          <div className="detail-box">
                            <p className="label">Privacy</p>
                            <p className="value">{profile.privacy}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )} */}

                  {activeTab === "Certificate" && (
                    <>
                      <Certificate />
                    </>
                  )}
                  {activeTab === "Project" && (
                    <>
                      <Project />
                    </>
                  )}

                  {activeTab === "Internship" && (
                    <>
                      {/* Education Section */}

                      <Prosetting />
                    </>
                  )}

                  {/* SETTINGS TAB */}
                  {activeTab === "Settings" && (

                    <form className="" action={""} method="post">
                      <div className="tab-content container my-4 border shadow-m ">
                        {/* <h2>Edit Profile</h2> */}

                        {/* About Me */}
                        <div className="mb-3">
                          <label>About Me:</label>
                          <textarea
                            value={profile.aboutMe}
                            onChange={(e) => handleChange("aboutMe", e.target.value)}
                            placeholder="Write something about yourself..."
                            className="w-100 p-2"
                            rows="4"
                          />
                        </div>
                        {/* <input  id="user.id" value={user.id}/> */}
                        {/* Row 1: Name + Email */}
                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="text"
                            value={profile.name}
                            name="name"
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Full Name"
                            className="flex-1"
                          />
                          <input
                            type="email"
                            value={profile.email}
                            name="email"
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="Email"
                            className="flex-1"
                          />
                        </div>

                        {/* Row 2: Phone + Location */}
                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="text"
                            value={profile.mobile_no}
                            name="mobile_no"
                            onChange={(e) => handleChange("mobile_no", e.target.value)}
                            placeholder="Phone"
                            className="flex-1"
                          />
                          <input
                            type="text"
                            value={profile.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            placeholder="Location"
                            className="flex-1"
                          />
                        </div>

                        {/* Row 3: DOB + Gender */}
                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="date"
                            value={profile.dob}
                            onChange={(e) => handleChange("dob", e.target.value)}
                            className="flex-1"
                          />
                          <select
                            value={profile.gender}
                            onChange={(e) => handleChange("gender", e.target.value)}
                            className="flex-1"
                          >
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                          </select>
                        </div>

                        {/* Row 4: Current Job Title + Company */}
                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="text"
                            value={profile.currentJobTitle}
                            onChange={(e) => handleChange("currentJobTitle", e.target.value)}
                            placeholder="Current Job Title"
                            className="flex-1"
                          />
                          <input
                            type="text"
                            value={profile.currentCompany}
                            onChange={(e) => handleChange("currentCompany", e.target.value)}
                            placeholder="Current Company"
                            className="flex-1"
                          />
                        </div>

                        {/* Row 5: Notice Period + Skills */}
                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="text"
                            value={profile.noticePeriod}
                            onChange={(e) => handleChange("noticePeriod", e.target.value)}
                            placeholder="Notice Period"
                            className="flex-1"
                          />
                          <textarea
                            value={profile.skills}
                            onChange={(e) => handleChange("skills", e.target.value)}
                            placeholder="Skills"
                            className="flex-1"
                          />
                        </div>


                        {/* <h6>Cover Letter</h6>
                        <textarea
                          value={profile.coverLetter}
                          onChange={(e) => handleChange("coverLetter", e.target.value)}
                          placeholder="Write your cover letter..."
                          className="w-100 mb-3"
                          rows="4"
                        />

                        <div className="d-flex gap-3 mb-3">
                          <select
                            value={profile.jobType}
                            onChange={(e) => handleChange("jobType", e.target.value)}
                            className="flex-1"
                          >
                            <option>Full-time</option>
                            <option>Part-time</option>
                            <option>Internship</option>
                            <option>Contract</option>
                          </select>

                          <input
                            type="text"
                            value={profile.preferredLocation}
                            onChange={(e) => handleChange("preferredLocation", e.target.value)}
                            placeholder="Preferred Location"
                            className="flex-1"
                          />
                        </div>

                        <div className="d-flex gap-3 mb-3">
                          <input
                            type="text"
                            value={profile.expectedSalary}
                            onChange={(e) => handleChange("expectedSalary", e.target.value)}
                            placeholder="Expected Salary"
                            className="flex-1"
                          />
                          <select
                            value={profile.relocate}
                            onChange={(e) => handleChange("relocate", e.target.value)}
                            className="flex-1"
                          >
                            <option>Yes</option>
                            <option>No</option>
                          </select>
                        </div>


                        <div className="d-flex gap-3 mb-4">
                          <select
                            value={profile.workMode}
                            onChange={(e) => handleChange("workMode", e.target.value)}
                            className="flex-1"
                          >
                            <option>Remote</option>
                            <option>Hybrid</option>
                            <option>Onsite</option>
                          </select>

                          <select
                            value={profile.privacy}
                            onChange={(e) => handleChange("privacy", e.target.value)}
                            className="flex-1"
                          >
                            <option>Public</option>
                            <option>Private</option>
                            <option>Only Recruiters</option>
                          </select>
                        </div> */}

                        <button
                          type="submit"
                          className="btn w-50" style={{ backgroundColor: "#253c69", color: "white" }}
                          onClick={handleSaveProfile}
                        >
                          Save Changes
                        </button>
                      </div>

                    </form>
                  )}

                </div>
              </div>
            </div>
          </div>
        </div></div>
    </>
  );
}

