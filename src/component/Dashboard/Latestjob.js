import React, { useState } from "react";
import { Link } from "react-router-dom";

import "./latestjob.css";
import Dashnav from "./Dashnav";



// Jobs Data
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechSoft Pvt Ltd",
    location: "Jaipur, Rajasthan",
    type: "Full-Time",
    posted: "2 days ago",
    salary: "₹25,000 - ₹40,000",
    logo: "https://img.icons8.com/color/48/react-native.png",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "CodeWave Solutions",
    location: "Gurugram, Haryana",
    type: "Part-Time",
    posted: "5 days ago",
    salary: "₹20,000 - ₹35,000",
    logo: "https://img.icons8.com/color/48/nodejs.png",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "DesignHub",
    location: "Bangalore, Karnataka",
    type: "Internship",
    posted: "1 week ago",
    salary: "₹10,000 - ₹15,000",
    logo: "https://img.icons8.com/color/48/figma--v1.png",
  },
  {
    id: 4,
    title: "Java Developer",
    company: "NextGen Tech",
    location: "Remote",
    type: "Contract",
    posted: "1 day ago",
    salary: "₹30,000 - ₹50,000",
    logo: "https://img.icons8.com/color/48/java-coffee-cup-logo.png",
  },
];

const LatestJobs = () => {
  const [search, setSearch] = useState("");

  // Filter jobs according to search
  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase()) ||
      job.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <Dashnav/>
      <div className="jobs-container  container  shadow-sm job-card  mt-4">
        <h2 className="page-title">Latest Job Openings</h2>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search jobs by title, company, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>
            <i className="fa-solid fa-magnifying-glass"></i> Search
          </button>
        </div>

        {/* Job Cards */}
        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <img src={job.logo} alt={job.company} className="job-logo" />
                  <div>
                    <h3>{job.title}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  <span className="job-type">{job.type}</span>
                </div>
                <p className="location">
                  <i className="fa-solid fa-location-dot"></i> {job.location}
                </p>
                <p className="salary">
                  <i className="fa-solid fa-indian-rupee-sign"></i> {job.salary}
                </p>
                <p className="posted">📅 {job.posted}</p>
                <Link to="/job-list" className="apply-btn">
            <i className="fa-solid fa-paper-plane">Apply Now</i> 
          </Link>
              </div>
            ))
          ) : (
            <p className="no-jobs">❌ No jobs found matching your search</p>
          )}
        </div>
      </div>
    </>
  );
};

export default LatestJobs;
