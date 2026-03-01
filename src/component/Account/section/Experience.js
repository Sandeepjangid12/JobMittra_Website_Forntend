
import { Button, Modal, Form } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import { IoAdd } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
// other imports...


function Experience({ activeTab }) {

  // ---------------- EXPERIENCE STATE ----------------
  const [experiences, setExperiences] = useState([]); // no default experiences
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

  // ===== Handlers: MUST be defined BEFORE JSX =====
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

  const handleExpChange = (e) => {
    const { name, value, type, checked } = e.target;
    setExpForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const companyLogos = {
    MuskOwl: "https://via.placeholder.com/50?text=MuskOwl",
    Google: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    Microsoft: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    Amazon: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    Meta: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg"
  };

  // State
  // Component mount hone par LocalStorage se load karna
  useEffect(() => {
    const savedExperiences = localStorage.getItem("experiences");
    if (savedExperiences) {
      setExperiences(JSON.parse(savedExperiences));
    }
  }, []);

  // Save Experience
  const handleExpSave = () => {
    let updatedExperiences = [...experiences];
    if (expEditIndex !== null) {
      // edit case
      updatedExperiences[expEditIndex] = expForm;
    } else {
      // add case
      updatedExperiences.push(expForm);
    }
    setExperiences(updatedExperiences);
    localStorage.setItem("experiences", JSON.stringify(updatedExperiences)); // ✅ persist data
    setExpShow(false);
  };

  // Delete Experience
  const handleExpDelete = (index) => {
    const updatedExperiences = experiences.filter((_, i) => i !== index);
    setExperiences(updatedExperiences);
    localStorage.setItem("experiences", JSON.stringify(updatedExperiences)); // ✅ update localStorage
    setExpShow(false);
  };

  const calculateDuration = (startMonth, startYear, endMonth, endYear, currentlyWorking) => {
    if (!startMonth || !startYear) return "";
    const startDate = new Date(`${startMonth} 1, ${startYear}`);
    const endDate = currentlyWorking
      ? new Date()
      : new Date(`${endMonth || startMonth} 1, ${endYear || startYear}`);
    let months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());
    const years = Math.floor(months / 12);
    const remMonths = months % 12;
    let result = "";
    if (years > 0) result += `${years} yr${years > 1 ? "s" : ""} `;
    if (remMonths > 0) result += `${remMonths} mo${remMonths > 1 ? "s" : ""}`;
    return result.trim();
  };

  return (
    <>



      <>

        {/* Experience timeline container */}

   <div className="container my-4 mx-1 border col-md-12 p-3" style={{ background: "#fff" }}>
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h6 className="fw-bold">Experience</h6>
    <div>
      <Button variant="" size="md" onClick={() => handleExpAdd()}>
        <IoAdd />
      </Button>
    </div>
  </div>

  {experiences.length > 0 ? (
    experiences.map((exp, index) => (
      <div
        key={index}
        className="d-flex align-items-start p-3 mb-3"
        style={{ background: "#fff", border: "0.2px dashed" }}
      >
        {/* Logo */}
        <img
          src={
            companyLogos[exp.company] ||
            `https://via.placeholder.com/50?text=${exp.company || "Logo"}`
          }
          alt={exp.company}
          style={{
            width: "50px",
            height: "50px",
            marginRight: "15px",
            objectFit: "contain",
            borderRadius: "4px",
            background: "#f5f5f5",
          }}
        />

        {/* Content */}
        <div className="flex-grow-1">
          {/* Title + Edit button same line */}
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="fw-semibold mb-1">{exp.title || "No Title"}</h6>
            <Button
              variant=""
              size="sm"
              onClick={() => handleExpEdit(index)}
              className="text-muted"
            >
              <MdEdit />
            </Button>
          </div>

          <p className="mb-1" style={{ fontSize: "15px", color: "#333" }}>
            {exp.company} - {exp.employmentType}
          </p>
          <p className="mb-1 text-muted" style={{ fontSize: "14px" }}>
            {exp.startMonth} {exp.startYear} -{" "}
            {exp.currentlyWorking
              ? "Present"
              : `${exp.endMonth} ${exp.endYear}`}{" "}
            ·{" "}
            {calculateDuration(
              exp.startMonth,
              exp.startYear,
              exp.endMonth,
              exp.endYear,
              exp.currentlyWorking
            )}
          </p>
          <p className="mb-1 text-muted" style={{ fontSize: "14px" }}>
            {exp.location} - {exp.locationType}
          </p>
          {exp.jobSource && (
            <p className="mb-1" style={{ fontSize: "14px" }}>
              <i className="fa-brands fa-linkedin text-primary"></i>{" "}
              {exp.jobSource}
            </p>
          )}
          {exp.description && (
            <p className="mb-0 col-md-8" style={{ fontSize: "14px" }}>
              {exp.description}
            </p>
          )}
        </div>
      </div>
    ))
  ) : (
    <p className="text-muted">No experience added yet.</p>
  )}
</div>






        {/* Experience Modal */}
        <Modal
          show={expShow}
          onHide={() => setExpShow(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>
              {expEditIndex !== null ? "Edit Experience" : "Add Experience"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group>
                <Form.Label>Title*</Form.Label>
                <Form.Control
                  className="border"
                  type="text"
                  name="title"
                  value={expForm.title}
                  onChange={handleExpChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Employment Type</Form.Label>
                <Form.Select
                  className="border"
                  name="employmentType"
                  value={expForm.employmentType}
                  onChange={handleExpChange}
                >
                  <option>Please select</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </Form.Select>
              </Form.Group>

              <Form.Group>
                <Form.Label>Company*</Form.Label>
                <Form.Control
                  className="border"
                  type="text"
                  name="company"
                  value={expForm.company}
                  onChange={handleExpChange}
                />
              </Form.Group>

              <Form.Check
                type="checkbox"
                label="Currently working"
                name="currentlyWorking"
                checked={expForm.currentlyWorking}
                onChange={handleExpChange}
              />

              <div className="d-flex gap-2">
                <Form.Group>
                  <Form.Label>Start Month</Form.Label>
                  <Form.Control
                    className="border"
                    type="text"
                    name="startMonth"
                    value={expForm.startMonth}
                    onChange={handleExpChange}
                  />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Start Year</Form.Label>
                  <Form.Control
                    className="border"
                    type="text"
                    name="startYear"
                    value={expForm.startYear}
                    onChange={handleExpChange}
                  />
                </Form.Group>
              </div>

              {!expForm.currentlyWorking && (
                <div className="d-flex gap-2">
                  <Form.Group>
                    <Form.Label>End Month</Form.Label>
                    <Form.Control
                      className="border"
                      type="text"
                      name="endMonth"
                      value={expForm.endMonth}
                      onChange={handleExpChange}
                    />
                  </Form.Group>
                  <Form.Group>
                    <Form.Label>End Year</Form.Label>
                    <Form.Control
                      className="border"
                      type="text"
                      name="endYear"
                      value={expForm.endYear}
                      onChange={handleExpChange}
                    />
                  </Form.Group>
                </div>
              )}

              <Form.Group>
                <Form.Label>Location</Form.Label>
                <Form.Control
                  className="border"
                  type="text"
                  name="location"
                  value={expForm.location}
                  onChange={handleExpChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Location Type</Form.Label>
                <Form.Select
                  className="border"
                  name="locationType"
                  value={expForm.locationType}
                  onChange={handleExpChange}
                >
                  <option>Onsite</option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                </Form.Select>
              </Form.Group>

              <Form.Group>
                <Form.Label>Description</Form.Label>
                <Form.Control
 
                  className="border"
                  as="textarea"
                  rows={3}
                  name="description"
                  value={expForm.description}
                  onChange={handleExpChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Profile Headline</Form.Label>
                <Form.Control
                  className="border"
                  type="text"
                  name="profileHeadline"
                  value={expForm.profileHeadline}
                  onChange={handleExpChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Job Source</Form.Label>
                <Form.Control
                  className="border"
                  type="text"
                  name="jobSource"
                  value={expForm.jobSource}
                  onChange={handleExpChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="danger"
              onClick={() => handleExpDelete(expEditIndex)} // expEditIndex is the index of the experience to delete
            >
              Delete
            </Button>

            <Button
              variant=""
              style={{ backgroundColor: "#253c69", color: "white" }}
              onClick={handleExpSave}
            >
              Save
            </Button>
          </Modal.Footer>
        </Modal>
      </>

    </>
  );
}

export default Experience;
