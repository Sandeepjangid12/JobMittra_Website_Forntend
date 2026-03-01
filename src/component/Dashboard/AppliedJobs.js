import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faCheckCircle,
  faSpinner,
  faTimesCircle,
  faHourglassHalf,
} from "@fortawesome/free-solid-svg-icons";
import "./Appliedjobs.css";
import Dashnav from "./Dashnav";

function Appliedjobs() {

  // Form state
  const [form, setForm] = useState({

    jobTitle: "",
    company: "",
    experience: "",
    skills: "",
    noticePeriod: "",
    expectedSalary: "",
    preferredLocation: "",
    jobType: "",
    workMode: "",
    relocate: "",
    linkedin: "",
    portfolio: "",

    resume: null,
  });

  const [errors, setErrors] = useState({});
  const [appliedJobs, setAppliedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("appliedJobs")) || [];
  });

  const [jobs, setJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("appliedJobs")) || [];
  });

  const [showAppModal, setShowAppModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);


  const [currentJob, setCurrentJob] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Sync localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem("appliedJobs", JSON.stringify(jobs));
  }, [jobs]);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!form.fullName) newErrors.fullName = "Full Name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.phone) newErrors.phone = "Phone is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setForm({ ...form, resume: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Submit new job application
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;



    const companyLogos = {
      google: "https://img.icons8.com/color/48/google-logo.png",
      microsoft: "https://img.icons8.com/color/48/microsoft.png",
      amazon: "https://img.icons8.com/color/48/amazon.png",
      facebook: "https://img.icons8.com/color/48/facebook.png",
      tcs: "https://img.icons8.com/color/48/tcs.png",        // ✅ custom added
      infosys: "https://img.icons8.com/color/48/infosys.png",// ✅ custom added
      wipro: "",    // ✅ custom added
      unknown: "https://img.icons8.com/color/48/wipro.png" // fallback
    };

    const companyName = form.company?.trim().toLowerCase();

    const newJobApplication = {
      ...form,
      id: Date.now(),
      position: form.jobTitle || "Web Developer",
      company: form.company || "Unknown Company",
      location: form.preferredLocation || "Unknown Location",
      salary: form.expectedSalary || "Not Set",
      experience: form.experience || "0",
      type: form.jobType || "Full-time",
      postedDate: new Date().toLocaleDateString(),
      status: "Processing",

      // ✅ Uses exact logo if available, otherwise shows "unknown"
      logo: companyLogos[companyName] || companyLogos.unknown,

      resume: form.resume ? form.resume.name : "",
    };


    const updatedJobs = [...jobs, newJobApplication];
    setJobs(updatedJobs);
    setAppliedJobs(updatedJobs);

    setShowAppModal(false);
    setShowSuccessModal(true);
  };


  // Delete job
  const handleDelete = (jobId) => {
    if (window.confirm("Are  you sure you want to delete this applied job?")) {
      const updatedJobs = jobs.filter((job) => job.id !== jobId);
      setJobs(updatedJobs);
    }
  };

  // Edit job
  const handleEdit = (job) => {
    setCurrentJob(job);
    setShowEditModal(true);
  };

  // View job
  const handleView = (job) => {
    setCurrentJob(job);
    setShowViewModal(true);
  };

  // Filtered jobs
  const filteredJobs = jobs.filter(
    (job) =>
      (filter === "All" || job.status === filter) &&
      (job.position || "").toLowerCase().includes(search.toLowerCase())
  );

  // Status Badge
  const getStatusBadge = (status) => {
    switch (status) {
      // case "Active":
      //   return (
      //     <span className="badge-custom active">
      //       <FontAwesomeIcon icon={faCheckCircle} /> Active
      //     </span>
      //   );
      case "Processing":
        return (
          <span className="badge-custom processing">
            <FontAwesomeIcon icon={faSpinner} spin /> Processing
          </span>
        );
      case "Rejected":
        return (
          <span className="badge-custom rejected">
            <FontAwesomeIcon icon={faTimesCircle} /> Rejected
          </span>
        );
      case "Completed":
        return (
          <span className="badge-custom completed">
            <FontAwesomeIcon icon={faHourglassHalf} /> Completed
          </span>
        );
      default:
        return (
          <span className="badge-custom">
            <FontAwesomeIcon icon={faHourglassHalf} /> Unknown
          </span>
        );
    }
  };

  return (
    <>
      <Dashnav />


      <div className="container shadow-sm job-card mt-4">
        <div className="container appliedjobs-container">
          <h4 className="text-left fw-bold">Job List</h4>

          {/* Search & Filter */}
          <div className="d-flex justify-content-between mb-4 search-filter">
            <div className="input-group w-50 border rounded">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faSearch} />
              </span>
              <input
                type="text"
                className="form-control border"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="form-select w-25"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Jobs</option>
              <option value="Active">Active</option>
              <option value="Processing">Processing</option>
              <option value="Rejected">Rejected</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Job List */}
          <div className="row">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div key={job.id} className="col-md-12 mb-3">
                  <div className="shadow-sm border  p-3 d-flex justify-content-between align-items-center">

                    {/* Left Section */}
                    <div className="d-flex align-items-center">
                      <img
                        src={job.logo}
                        alt={job.position}
                        className="me-3"
                        style={{ width: "45px", height: "45px", objectFit: "contain" }}
                      />
                      <div>
                        <h5 className="fw-bold mb-1">{job.position}</h5>

                        {/* Company + Location + Posted Date in one line */}
                        <p className="mb-0 text-muted d-flex align-items-center gap-2" style={{ fontSize: "14px" }}>
                          {/* <b>{job.company}</b> */}
                          <span>|</span>
                          <i className="fa-solid fa-location-dot text-secondary"></i> {job.location}
                          <span>|</span>
                          <i className="fa-regular fa-calendar-days text-secondary"></i> {job.postedDate}
                        </p>
                      </div>

                    </div>

                    {/* Right Section */}
                    <div className="text-end">

                      {/* Status Icon */}
                      {job.status === "Processing" && (
                        <img
                          src="//static.naukimg.com/s/8/801/i/src/resources/svg/mnj-verifycheck.370feef4.svg"
                          alt="Processing"
                          style={{ width: '2rem', marginRight: " 2.3rem", verticalAlign: 'middle', filter: 'hue-rotate(-75deg) saturate()' }}
                        />
                      )}
                      {job.status === "Rejected" && (
                        <img
                          src="https://img.icons8.com/?size=100&id=poVlgAcqxww6&format=png&color=FA5252"
                          alt="Rejected"
                          style={{ width: '2rem', marginRight: " 2.3rem", verticalAlign: 'middle' }}
                        />
                      )}
                      {job.status === "Completed" && (
                        <img
                          src="//static.naukimg.com/s/8/801/i/src/resources/svg/mnj-verifycheck.370feef4.svg"
                          alt="Completed"
                          style={{ width: '2rem', marginRight: " 2.3rem", verticalAlign: 'middle' }}
                        />
                      )}



                      <div className="d-flex justify-content-end mt-3 gap-2">
                        {/* View Button */}
                        <button
                          className="btn rounded-circle border d-flex align-items-center justify-content-center"
                          style={{
                            backgroundColor: "#d3d3d3",
                            width: "1.6rem",
                            height: "1.6rem",
                            padding: "0"
                          }}
                          onClick={() => handleView(job)}
                        >
                          <i className="fa-solid fa-eye text-dark" style={{ fontSize: "0.8rem" }}></i>
                        </button>

                        {/* Edit Button */}
                        <button
                          className="btn rounded-circle border d-flex align-items-center justify-content-center"
                          style={{
                            backgroundColor: "#d3d3d3",
                            width: "1.6rem",
                            height: "1.6rem",
                            padding: "0"
                          }}
                          onClick={() => handleEdit(job)}
                        >
                          <i className="fa-solid fa-pen-to-square text-dark" style={{ fontSize: "0.8rem" }}></i>
                        </button>

                        {/* Delete Button */}
                        <button
                          className="btn rounded-circle border d-flex align-items-center justify-content-center"
                          style={{
                            backgroundColor: "#d3d3d3",
                            width: "1.6rem",
                            height: "1.6rem",
                            padding: "0"
                          }}
                          onClick={() => handleDelete(job.id)}
                        >
                          <i className="fas fa-trash text-dark" style={{ fontSize: "0.8rem" }}></i>
                        </button>
                      </div>
                    </div>




                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted">No jobs found...</p>
            )}
          </div>

        </div>
      </div>



      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Job Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentJob && (
            <div className="row">
              <div className="col-md-6 mb-2">
                <p><b>Company:</b> {currentJob.company}</p>
              </div>
              <div className="col-md-6 mb-2">
                <p><b>Location:</b> {currentJob.location}</p>
              </div>
              <div className="col-md-6 mb-2">
                <p><b>Salary:</b> {currentJob.salary}</p>
              </div>
              <div className="col-md-6 mb-2">
                <p><b>Experience:</b> {currentJob.experience}</p>
              </div>
              <div className="col-md-6 mb-2">
                <p><b>Type:</b> {currentJob.type}</p>
              </div>
              <div className="col-md-6 mb-2">
                <p><b>Posted:</b> {currentJob.postedDate}</p>
              </div>
              <div className="col-md-6 mb-2">
                {currentJob.resume && (
                  <p>
                    <strong>Resume:</strong>{" "}
                    <a
                      href={currentJob.resume} // This is the Base64 string
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Resume
                    </a>
                  </p>
                )}

              </div>


              <div className="col-md-6 mb-2">
                {currentJob.coverLetter && (
                  <p>
                    <strong>Cover Letter:</strong>{" "}
                    <a
                      href={currentJob.coverLetter} // This is the Base64 string
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Cover Letter
                    </a>
                  </p>
                )}
              </div>



              <div className="col-md-6 mb-2">
                <p>
                  <b>Status:</b>{" "}
                  <span
                    className={`badge ${currentJob.status === "Completed"
                        ? "bg-success"
                        : currentJob.status === "Rejected"
                          ? "bg-danger"
                          : "bg-warning"
                      }`}
                  >
                    {currentJob.status}
                  </span>

                  {currentJob.status === "Processing" && (
                    <img
                      src="//static.naukimg.com/s/8/801/i/src/resources/svg/mnj-verifycheck.370feef4.svg"
                      alt="Processing"
                      style={{
                        width: "2rem",
                        marginLeft: "0.5rem",
                        verticalAlign: "middle",
                        filter: "hue-rotate(-75deg) saturate()",
                      }}
                    />
                  )}

                  {currentJob.status === "Rejected" && (
                    <img
                      src="https://img.icons8.com/?size=100&id=poVlgAcqxww6&format=png&color=FA5252"
                      alt="Rejected"
                      style={{
                        width: "2rem",
                        marginLeft: "0.5rem",
                        verticalAlign: "middle",
                      }}
                    />
                  )}

                  {currentJob.status === "Completed" && (
                    <img
                      src="//static.naukimg.com/s/8/801/i/src/resources/svg/mnj-verifycheck.370feef4.svg"
                      alt="Completed"
                      style={{
                        width: "2rem",
                        marginLeft: "0.5rem",
                        verticalAlign: "middle",
                      }}
                    />
                  )}
                </p>

              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>


      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Job</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentJob && (
            <>
              <div className="mb-3">
                <label className="form-label">Position</label>
                <input

                  type="text"
                  className="form-control border"
                  value={currentJob.position}
                  onChange={(e) =>
                    setCurrentJob({ ...currentJob, position: e.target.value })
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-control border"
                  value={currentJob.company}
                  onChange={(e) =>
                    setCurrentJob({ ...currentJob, company: e.target.value })
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control border"
                  value={currentJob.location}
                  onChange={(e) =>
                    setCurrentJob({ ...currentJob, location: e.target.value })
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="text"
                  className="form-control border"
                  value={currentJob.salary}
                  onChange={(e) =>
                    setCurrentJob({ ...currentJob, salary: e.target.value })
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select border"
                  value={currentJob.status}
                  onChange={(e) =>
                    setCurrentJob({ ...currentJob, status: e.target.value })
                  }
                >
                  <option>Active</option>
                  <option>Processing</option>
                  <option>Rejected</option>
                  <option>Completed</option>
                </select>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-secondary"
            onClick={() => setShowEditModal(false)}
          >
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              const updatedJobs = jobs.map((job) =>
                job.id === currentJob.id ? currentJob : job
              );
              setJobs(updatedJobs);
              setShowEditModal(false);
            }}
          >
            Save Changes
          </button>
        </Modal.Footer>
      </Modal>




    </>
  );
}

export default Appliedjobs;
