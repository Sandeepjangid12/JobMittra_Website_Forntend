import React, { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
const Education = () => {
    const [activeTab, setActiveTab] = useState("Education");
    const [showModal, setShowModal] = useState(false);
    const [currentFormType, setCurrentFormType] = useState("");
    const [educationData, setEducationData] = useState({});
    const [form, setForm] = useState({});

    // Labels
    const labels = {
        classX: "Class X",
        classXII: "Class XII",
        graduation: "Graduation/Diploma",
        masters: "Masters/Post-Graduation",
        phd: "Doctorate/PhD",
        // belowX: "Below 10th",
    };

    // ✅ Load saved education on first render
    useEffect(() => {
        const saved = localStorage.getItem("educationData");
        if (saved) {
            setEducationData(JSON.parse(saved));
        }
    }, []);

    // ✅ Save educationData to localStorage whenever it changes
    useEffect(() => {
        if (Object.keys(educationData).length > 0) {
            localStorage.setItem("educationData", JSON.stringify(educationData));
        }
    }, [educationData]);

    // ✅ Save form data into educationData
    const handleSave = () => {
        const updated = { ...educationData, [currentFormType]: form };
        setEducationData(updated);
        localStorage.setItem("educationData", JSON.stringify(updated)); // direct save bhi
        setShowModal(false);
    };

    // ✅ Input change handler
    const handleChange = (e) => {
        const { id, name, value, type } = e.target;
        const key = type === "radio" ? name : id || name;
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    // ✅ Modal open
    const openForm = (type) => {
        setCurrentFormType(type);
        setForm(educationData[type] || {}); // pehle se data hai to load karo
        setShowModal(true);

    };


    const handleDelete = (type) => {
        const updated = { ...educationData };
        delete updated[type];
        setEducationData(updated);
    };






    const educationOrder = ["classX", "classXII", "graduation", "masters", "phd"];



    return (
        <>
            <div className="container my-3 mx-3 border col-md-12 p-3">
                <div>
                    <h3 className="mt-2">Education</h3>
                    <p className="my-1">
                        Your qualifications help employers know your educational background
                    </p>
                </div>

                {/* Show Add options in fixed order */}
                {educationOrder.map((key) =>
                    !educationData[key] ? (
                        <p
                            key={key}
                            onClick={() => {
                                setCurrentFormType(key);
                                setForm({});
                                setShowModal(true);
                            }}
                            className="text-primary"
                            style={{ cursor: "pointer" }}
                        >
                            Add {labels[key]}
                        </p>
                    ) : null
                )}

                {/* Show saved education in fixed order */}
           <div className="timeline-container" style={{ position: "relative", paddingLeft: "20px" }}>
  {/* Vertical line */}
  <div
    style={{
      position: "absolute",
      left: "9px",
      top: "0",
      bottom: "0",
      width: "2px",
      borderLeft: "2px dotted #8b9491 ",
    }}
  ></div>

  {educationOrder.map(
    (type, idx) =>
      educationData[type] && (
        <div key={idx} className="mb-2 border p-2" style={{ position: "relative" }}>
          {/* Dot on line */}
          <div
            style={{
              position: "absolute",
              left: "-16px",
              top: "-2px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#31CE36",
              boxShadow: "0 0 10px #6effcf, 0 0 20px #6effcf, 0 0 30px #6effcf",
              animation: "glow 1.5s infinite alternate",
            }}
          ></div>

          {/* Title + Buttons in one row */}
          <div className="d-flex align-items-center justify-content-between ">
            {/* Left side: Label + University */}
            <b>
              {labels[type]}{" "}
              {type === "graduation" && educationData[type].universityGrad && (
                <span className="fw-bold text-dark">– From {educationData[type].universityGrad}</span>
              )}
              {type === "masters" && educationData[type].universityMasters && (
                <span className="fw-bold text-dark">– From {educationData[type].universityMasters}</span>
              )}
              {type === "phd" && educationData[type].universityPhD && (
                <span className="fw-bold text-dark">– From {educationData[type].universityPhD}</span>
              )}
            </b>

            {/* Right side: Edit + Delete */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm"
                onClick={() => {
                  setCurrentFormType(type);
                  setForm(educationData[type]);
                  setShowModal(true);
                }}
              >
                <CiEdit />
              </button>
              <button
                className="btn btn-sm"
                onClick={() => {
                  const updated = { ...educationData };
                  delete updated[type];
                  setEducationData(updated);
                }}
              >
                <MdDelete />
              </button>
            </div>
          </div>

          {/* Education Details */}
          <p className="text-muted mb-1">
            {type === "classX" && (
              <>
                {educationData[type].board10 && (
                  <span className="fw-normal text-dark">{educationData[type].board10}</span>
                )}
                ,{" "}
                {educationData[type].schoolMedium10 && (
                  <span className="fw-normal text-dark">{educationData[type].schoolMedium10}</span>
                )}
                <br />
                {educationData[type].marks10 && <>Scored: {educationData[type].marks10}%</>},{" "}
                {educationData[type].passingYear10 && <>Passed out in: {educationData[type].passingYear10}</>}
              </>
            )}
            {type === "classXII" && (
              <>
                {educationData[type].board12 && (
                  <span className="fw-normal text-dark">{educationData[type].board12}</span>
                )}
                ,{" "}
                {educationData[type].schoolMedium12 && (
                  <span className="fw-normal text-dark">{educationData[type].schoolMedium12}</span>
                )}
                <br />
                {educationData[type].marks12 && <>Scored: {educationData[type].marks12}%</>},{" "}
                {educationData[type].passingYear12 && <>Passed out in: {educationData[type].passingYear12}</>}
              </>
            )}
            {type === "graduation" && (
              <>
                {educationData[type].courseGrad && (
                  <span className="fw-normaltext-gray">{educationData[type].courseGrad}</span>
                )}
                ,{" "}
                {educationData[type].specializationGrad && (
                  <span className="fw-normal text-gray">{educationData[type].specializationGrad}</span>
                )}
                <br />
                {educationData[type].endYearGrad && <>Graduated in: {educationData[type].endYearGrad}</>},{" "}
                {educationData[type].courseTypeGrad && <span>{educationData[type].courseTypeGrad}</span>}
              </>
            )}
            {type === "masters" && (
              <>
                {educationData[type].courseMasters && (
                  <span className="fw-normal text-gray">{educationData[type].courseMasters}</span>
                )}
                ,{" "}
                {educationData[type].specializationMasters && (
                  <span className="fw-normal text-gray">{educationData[type].specializationMasters}</span>
                )}
                <br />
                {educationData[type].endYearMasters && <>Graduated in: {educationData[type].endYearMasters}</>},{" "}
                {educationData[type].courseTypeMasters && <span>{educationData[type].courseTypeMasters}</span>}
              </>
            )}
            {type === "phd" && (
              <>
                {educationData[type].coursePhD && (
                  <span className="fw-normal text-gray">{educationData[type].coursePhD}</span>
                )}
                ,{" "}
                {educationData[type].specializationPhD && (
                  <span className="fw-normaltext-gray">{educationData[type].specializationPhD}</span>
                )}
                <br />
                {educationData[type].endYearPhD && <>Graduated in: {educationData[type].endYearPhD}</>},{" "}
                {educationData[type].courseTypePhD && <span>{educationData[type].courseTypePhD}</span>}
              </>
            )}
          </p>
        </div>
      )
  )}

  {/* Add end dot at bottom */}
  <div
    style={{
      position: "absolute",
      left: "5px",
      bottom: "0",
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      backgroundColor: "#31CE36",
      boxShadow: "0 0 10px #6effcf, 0 0 20px #6effcf, 0 0 30px #6effcf",
      animation: "glow 1.5s infinite alternate",
    }}
  ></div>
</div>



                {/* Modal */}
                {showModal && (
                    <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                        <Modal.Header closeButton>
                            <Modal.Title>
                                {currentFormType === "phd" && "Add Doctorate / PhD"}
                                {currentFormType === "masters" && "Add Masters / Post-Graduation"}
                                {currentFormType === "graduation" && "Add Graduation / Diploma"}
                                {currentFormType === "classXII" && "Add Class XII"}
                                {currentFormType === "classX" && "Add Class X"}
                            </Modal.Title>
                        </Modal.Header>

                        <Modal.Body>
                            {/* Class X */}
                            {currentFormType === "classX" && (
                                <>
                                    <div className="mb-3">
                                        <label className="form-label">Board</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="board10"
                                            value={form.board10 || ""}
                                            onChange={handleChange}
                                            placeholder="Select board"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Passing out year</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="passingYear10"
                                            value={form.passingYear10 || ""}
                                            onChange={handleChange}
                                            placeholder="Select passing out year"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">School medium</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="schoolMedium10"
                                            value={form.schoolMedium10 || ""}
                                            onChange={handleChange}
                                            placeholder="Select medium"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Marks</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="marks10"
                                            value={form.marks10 || ""}
                                            onChange={handleChange}
                                            placeholder="% marks of 100 maximum"
                                            min="0"
                                            max="100"
                                            required
                                        />
                                    </div>
                                </>
                            )}

                            {/* Class XII */}
                            {currentFormType === "classXII" && (
                                <>
                                    <div className="mb-3">
                                        <label className="form-label">Board</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="board12"
                                            value={form.board12 || ""}
                                            onChange={handleChange}
                                            placeholder="Select board"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Passing out year</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="passingYear12"
                                            value={form.passingYear12 || ""}
                                            onChange={handleChange}
                                            placeholder="Select passing out year"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">School medium</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="schoolMedium12"
                                            value={form.schoolMedium12 || ""}
                                            onChange={handleChange}
                                            placeholder="Select medium"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Marks</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="marks12"
                                            value={form.marks12 || ""}
                                            onChange={handleChange}
                                            placeholder="% marks of 100 maximum"
                                            min="0"
                                            max="100"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">English marks</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="englishMarks"
                                            value={form.englishMarks || ""}
                                            onChange={handleChange}
                                            placeholder="Marks (out of 100)"
                                            min="0"
                                            max="100"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Maths marks</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="mathsMarks"
                                            value={form.mathsMarks || ""}
                                            onChange={handleChange}
                                            placeholder="Marks (out of 100)"
                                            min="0"
                                            max="100"
                                        />
                                    </div>
                                </>
                            )}

                            {/* Graduation / Masters / PhD */}
                            {["graduation", "masters", "phd"].includes(currentFormType) && (
                                <>
                                    <div className="mb-3">
                                        <label className="form-label">University/Institute</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id={currentFormType === "graduation" ? "universityGrad" : currentFormType === "masters" ? "universityMasters" : "universityPhD"}
                                            value={
                                                currentFormType === "graduation"
                                                    ? form.universityGrad || ""
                                                    : currentFormType === "masters"
                                                        ? form.universityMasters || ""
                                                        : form.universityPhD || ""
                                            }
                                            onChange={handleChange}
                                            placeholder="Select university/institute"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Course</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id={currentFormType === "graduation" ? "courseGrad" : currentFormType === "masters" ? "courseMasters" : "coursePhD"}
                                            value={
                                                currentFormType === "graduation"
                                                    ? form.courseGrad || ""
                                                    : currentFormType === "masters"
                                                        ? form.courseMasters || ""
                                                        : form.coursePhD || ""
                                            }
                                            onChange={handleChange}
                                            placeholder="Select course"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Specialization</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id={currentFormType === "graduation" ? "specializationGrad" : currentFormType === "masters" ? "specializationMasters" : "specializationPhD"}
                                            value={
                                                currentFormType === "graduation"
                                                    ? form.specializationGrad || ""
                                                    : currentFormType === "masters"
                                                        ? form.specializationMasters || ""
                                                        : form.specializationPhD || ""
                                            }
                                            onChange={handleChange}
                                            placeholder="Select specialization"
                                            required
                                        />
                                    </div>
                                    {/* Course type radio buttons */}
                                    <div className="mb-3">
                                        <label className="form-label">Course type</label>
                                        <div>
                                            {["Full time", "Part time", "Correspondence/Distance learning"].map((typeOption) => {
                                                const field = currentFormType === "graduation" ? "courseTypeGrad" : currentFormType === "masters" ? "courseTypeMasters" : "courseTypePhD";
                                                return (
                                                    <div key={typeOption} className="form-check form-check-inline">
                                                        <input
                                                            className="form-check-input"
                                                            type="radio"
                                                            name={field}
                                                            value={typeOption}
                                                            checked={form[field] === typeOption}
                                                            onChange={handleChange}
                                                        />
                                                        <label className="form-check-label">{typeOption}</label>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    <div className="row mb-3">
                                        <label className="form-label">Course duration</label>
                                        <div className="col">
                                            <input
                                                type="number"
                                                className="form-control"
                                                id={currentFormType === "graduation" ? "startYearGrad" : currentFormType === "masters" ? "startYearMasters" : "startYearPhD"}
                                                value={
                                                    currentFormType === "graduation"
                                                        ? form.startYearGrad || ""
                                                        : currentFormType === "masters"
                                                            ? form.startYearMasters || ""
                                                            : form.startYearPhD || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Starting year"
                                                required
                                            />
                                        </div>
                                        <div className="col">
                                            <input
                                                type="number"
                                                className="form-control"
                                                id={currentFormType === "graduation" ? "endYearGrad" : currentFormType === "masters" ? "endYearMasters" : "endYearPhD"}
                                                value={
                                                    currentFormType === "graduation"
                                                        ? form.endYearGrad || ""
                                                        : currentFormType === "masters"
                                                            ? form.endYearMasters || ""
                                                            : form.endYearPhD || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Ending year"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Grading system</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id={currentFormType === "graduation" ? "gradingGrad" : currentFormType === "masters" ? "gradingMasters" : "gradingPhD"}
                                            value={
                                                currentFormType === "graduation"
                                                    ? form.gradingGrad || ""
                                                    : currentFormType === "masters"
                                                        ? form.gradingMasters || ""
                                                        : form.gradingPhD || ""
                                            }
                                            onChange={handleChange}
                                            placeholder="Select grading system"
                                            required
                                        />
                                    </div>
                                </>
                            )}
                        </Modal.Body>

                        <Modal.Footer>
                            <button className="btn btn-primary" onClick={handleSave}>
                                Save
                            </button>
                        </Modal.Footer>
                    </Modal>
                )}
            </div>























        </>
    )
}

export default Education
