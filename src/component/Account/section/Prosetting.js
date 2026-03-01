import React, { useState, useEffect } from "react";



function Prosetting() {

const [activeTab, setActiveTab] = useState("About");

  const [user, setUser] = useState(() => {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    });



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
    
  
    const handleSaveProfile = async (e) => {
      e.preventDefault();
  
      try {
        // convert profile data into query params
        const queryParams = new URLSearchParams({
          id: user.id,  // correct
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
    // State
  
  
  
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
  





  return (
   <>


                    <form className="" action={""} method="post">
                      <div className="tab-content container my-4 border shadow-m ">
                        <h2>Edit Profile</h2>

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

                        {/* Cover Letter */}
                        <h6>Cover Letter</h6>
                        <textarea
                          value={profile.coverLetter}
                          onChange={(e) => handleChange("coverLetter", e.target.value)}
                          placeholder="Write your cover letter..."
                          className="w-100 mb-3"
                          rows="4"
                        />

                        {/* Job Preferences */}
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

                        {/* Salary + Relocate */}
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

                        {/* Work Mode + Privacy */}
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
                        </div>
                        {/* 
<input type="hidden" name="id" value={user.id} /> */}


                        {/* Save Button */}
                        <button
                          type="submit"
                          className="btn w-50" style={{ backgroundColor: "#253c69", color: "white" }}
                          onClick={handleSaveProfile}
                        >
                          Save Changes
                        </button>
                      </div>

                    </form>

   
   
   
   
   
   
   
   </>
  )
}

export default Prosetting
