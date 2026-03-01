import React, { useState } from "react";
import { Modal, Button, Form, ProgressBar } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../Application-form/Apply_job.css";
import { Link } from "react-router-dom";

import Dashnav from "../Dashboard/Dashnav";
const Single_jo = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    currentCTC: "",
    expectedCTC: "",
    experience: "",
    noticePeriod: "",
    keySkills: "",
    linkedin: "",
    portfolio: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const validateForm = () => {
    const newErrors = {};
    if (!form.currentCTC.trim()) newErrors.currentCTC = "Current CTC is required";
    if (!form.expectedCTC.trim()) newErrors.expectedCTC = "Expected CTC is required";
    if (!form.experience.trim()) newErrors.experience = "Experience is required";
    if (!form.noticePeriod.trim()) newErrors.noticePeriod = "Notice period is required";
    if (!form.keySkills.trim()) newErrors.keySkills = "Key skills are required";

    return newErrors;
  };
  

  

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    setShowAppModal(false);
    // Reset form if needed
  };


  const handleChange = (e) => {
  const { name, files } = e.target;
  if (files) {
    setForm({ ...form, [name]: files[0] }); // Save the File object, NOT its name
  } else {
    setForm({ ...form, [name]: e.target.value });
  }
};
  const [showAppModal, setShowAppModal] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault();

  // Check required fields
  const requiredFields = ["location", "currentCTC", "expectedCTC", "experience", "noticePeriod", "resume"];
  for (let field of requiredFields) {
    if (!form[field] || (typeof form[field] === "string" && form[field].trim() === "")) {
      alert(`Please fill the ${field} field.`);
      return;
    }
  }

  // Numeric validation
  if (isNaN(form.currentCTC) || isNaN(form.expectedCTC) || isNaN(form.experience)) {
    alert("CTC and Experience must be numbers.");
    return;
  }

  // Function to convert File to Base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // Convert resume and cover letter
  Promise.all([fileToBase64(form.resume), fileToBase64(form.coverLetter)])
    .then(([resumeBase64, coverLetterBase64]) => {
      const newApplication = {
        id: Date.now(),
        position: "Full Stack Developer",
        company: form.companyName || "Unknown Company",
        location: form.location,
        salary: form.expectedCTC,
        experience: form.experience,
        noticePeriod: form.noticePeriod,
        keySkills: form.keySkills,
        linkedin: form.linkedin || "",
        portfolio: form.portfolio || "",
        type: "Full-time",
        postedDate: new Date().toLocaleDateString(),
        status: "Processing",
        logo: "https://img.icons8.com/color/48/source-code.png",
        resume: resumeBase64,
        coverLetter: coverLetterBase64,
      };

      // Save in localStorage
      const appliedJobs = JSON.parse(localStorage.getItem("appliedJobs") || "[]");
      appliedJobs.push(newApplication);
      localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

      setShowAppModal(false);
      setShowSuccessModal(true);
      setForm({}); // reset form
    })
    .catch((err) => {
      console.error("Error reading files:", err);
      alert("Failed to read resume/cover letter.");
    });}






// const handleSubmit = (e) => {
//   setShowAppModal(false);
//   e.preventDefault();
//   if (validateForm()) {

//     let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
//     appliedJobs.push({
//       id: Date.now(),
//       ...form,
//       logo: "https://img.icons8.com/color/48/source-code.png",
//       appliedDate: new Date().toLocaleDateString(),
//       status: "Processing",
//       resume: form.resume ? form.resume.name : "",
//     });
  
//     localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

//     setShowSuccessModal(true);
//   }
// };






  return (
    <>
      {/* Page Heading */}
      <div className="page-heading-section section bg-parallax" data-bg-image="assets/images/bg/bg-1.jpg" data-overlay="50">
        <div className="container">
          <div className="page-heading-content text-center">
            <h3 className="title">Full Stack Backend Developer</h3>
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item"><a href="job-list.html">Jobs</a></li>
              <li className="breadcrumb-item active">Full Stack Backend Developer</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="section section-padding">
        <div className="container">
          <div className="row mb-n5">

            {/* Job Details */}
            <div className="col-lg-8 col-12 mb-5 pe-lg-5">
              <div className="job-list-details">
                <div className="job-details-head row mx-0">
                  <div className="company-logo col-auto">
                    <a href="company-single.html"><img src="assets/images/companies/company-1.png" alt="Company Logo" /></a>
                  </div>
                  <div className="salary-type col-auto order-sm-3">
                    <span className="salary-range">$5000 - $8000</span>
                    <span className="badge bg-success">Full Time</span>
                  </div>
                  <div className="content col">
                    <h5 className="title">Full Stack Backend Developer</h5>
                    <ul className="meta">
                      <li><strong className="text-primary"><a href="/">Envato</a></strong></li>
                      <li><i className="fa fa-map-marker"></i> 2023 Willshire Glen, GA-30009</li>
                    </ul>
                  </div>
                </div>

                <div className="job-details-body">
                  <h6 className="mb-3">Job Description</h6>
                  <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit...</p>
                  <h6 className="mb-3 mt-4">Responsibilities</h6>
                  <ul>
                    <li>Proven work experience as a web designer</li>
                    <li>Demonstrable graphic design skills with a strong portfolio</li>
                    <li>Proficiency in HTML, CSS and JavaScript</li>
                  </ul>
                  <h6 className="mb-3 mt-4">Education + Experience</h6>
                  <ul>
                    <li>Advanced degree or equivalent experience in graphic and web design</li>
                    <li>3 or more years of professional design experience</li>
                  </ul>
                  <h6 className="mb-3 mt-4">Benefits</h6>
                  <ul>
                    <li>Medical insurance</li>
                    <li>Dental insurance</li>
                    <li>Vision insurance</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 col-12 mb-5">
              <div className="sidebar-wrap">

                <div className="sidebar-widget">
                  <div className="inner">
                    <div className="row m-n2">
                      <div className="col-xl-auto col-lg-12 col-sm-auto col-12 p-2">
                        <a href="#" className="d-block btn btn-outline-secondary">
                          <i className="fa fa-heart-o me-1"></i> Save Job
                        </a>
                      </div>
                      <div className="col-xl-auto col-lg-12 col-sm-auto col-12 p-2">
                        {/* Apply Now Button */}
                        <button
                          className="d-block btn btn-primary"
                          onClick={() => setShowAppModal(true)}
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sidebar-widget">
                  <div className="inner">
                    <h6 className="title">Job Overview</h6>
                    <ul className="job-overview list-unstyled">
                      <li><strong>Published on:</strong> Nov 6, 2023</li>
                      <li><strong>Vacancy:</strong> 02</li>
                      <li><strong>Employment Status:</strong> Full-time</li>
                      <li><strong>Experience:</strong> 2 to 3 year(s)</li>
                      <li><strong>Job Location:</strong> Willshire Glen</li>
                      <li><strong>Salary:</strong> $5k - $8k</li>
                      <li><strong>Gender:</strong> Any</li>
                      <li><strong>Application Deadline:</strong> Dec 15, 2023</li>
                    </ul>
                  </div>
                </div>

                <div className="sidebar-widget">
                  <div className="inner">
                    <h6 className="title">Job Location</h6>
                    <div className="job-location-map">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2224905.8379164026!2d-63.27089988050263!3d-2.8569688249815943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91e8605342744385%3A0x3d3c6dc1394a7fc7!2sAmazon%20Rainforest!5e0!3m2!1sen!2sbd!4v1635401091721!5m2!1sen!2sbd"
                        allowFullScreen
                        loading="lazy"
                        title="Job Location"
                      ></iframe>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

{/* Modal with Job Application Form */}
<Modal show={showAppModal} onHide={() => setShowAppModal(false)} size="lg" centered>
  <Modal.Header closeButton>
    <Modal.Title>Apply for Job</Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <Form onSubmit={handleSubmit}>
      <h4 className="mb-4">Professional Info</h4>

      <div className="row">
        <div className="col-md-12">
          <Form.Group className="mb-3">
            <Form.Label>Location*</Form.Label>
            <Form.Control
              className="border rounded"
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="City, State"
            />
          </Form.Group>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Current CTC (₹)*</Form.Label>
            <Form.Control
              className="border rounded"
              type="text"
              name="currentCTC"
              value={form.currentCTC}
              onChange={handleChange}
              placeholder="e.g., 500000"
            />
          </Form.Group>
        </div>

        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Expected CTC (₹)*</Form.Label>
            <Form.Control
              className="border rounded"
              type="text"
              name="expectedCTC"
              value={form.expectedCTC}
              onChange={handleChange}
              placeholder="e.g., 700000"
            />
          </Form.Group>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Experience (in years)*</Form.Label>
            <Form.Control
              className="border rounded"
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              placeholder="e.g., 3"
            />
          </Form.Group>
        </div>

        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Notice Period (in days)*</Form.Label>
            <Form.Control
              className="border rounded"
              type="text"
              name="noticePeriod"
              value={form.noticePeriod}
              onChange={handleChange}
              placeholder="e.g., 30"
            />
          </Form.Group>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Portfolio/GitHub (Optional)</Form.Label>
            <Form.Control
              className="border rounded"
              type="url"
              name="portfolio"
              value={form.portfolio}
              onChange={handleChange}
              placeholder="https://github.com/yourprofile"
            />
          </Form.Group>
        </div>

        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>LinkedIn Profile (Optional)</Form.Label>
            <Form.Control
              className="border rounded"
              type="url"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </Form.Group>
        </div>
      </div>

      {/* Resume Upload */}
      <div className="row">
        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Upload Resume (PDF/DOC)*</Form.Label>
            <Form.Control
              className="border rounded"
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
            />
          </Form.Group>
        </div>

        {/* Cover Letter Upload */}
        <div className="col-md-6">
          <Form.Group className="mb-3">
            <Form.Label>Upload Cover Letter (Optional)</Form.Label>
            <Form.Control
              className="border rounded"
              type="file"
              name="coverLetter"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
            />
          </Form.Group>
        </div>
      </div>

      <Button type="submit" variant="primary" className="mt-3">
        Submit Application
      </Button>
    </Form>
  </Modal.Body>
</Modal>


      {/* Success Modal */}
     <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>Your application was submitted successfully ✅</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => navigate("/AppliedJob")}>
            OK
          </Button>

        </Modal.Footer>
      </Modal>
     



    </>
  );
}

export default Single_jo;