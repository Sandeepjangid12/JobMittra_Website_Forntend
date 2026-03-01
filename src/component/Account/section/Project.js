import React, { useState, useEffect } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { MdEdit } from "react-icons/md";
import { GrLinkNext } from "react-icons/gr";

const skillSuggestions = [
    "JavaScript", "React", "Node.js", "Python", "Java", "C++", "HTML", "CSS",
    "SQL", "MongoDB", "AWS", "Docker", "Git", "Figma", "UI/UX Design",
    "Machine Learning", "Data Analysis", "Project Management", "Agile",
    "Communication"
];

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const years = Array.from({ length: 30 }, (_, i) => 2025 - i); // 2025 → 1995

function Project() {
    // ---------------- STATE ----------------
    const [showModal, setShowModal] = useState(false);
    const [projects, setProjects] = useState([]);
    const [currentProject, setCurrentProject] = useState(null);

    // form states
    const [name, setName] = useState("");
    const [startMonth, setStartMonth] = useState("");
    const [startYear, setStartYear] = useState("");
    const [endMonth, setEndMonth] = useState("");
    const [endYear, setEndYear] = useState("");
    const [description, setDescription] = useState("");
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [skillInput, setSkillInput] = useState("");
    const [url, setUrl] = useState("");

    // ---------------- Load Projects ----------------
    useEffect(() => {
        const savedProjects = localStorage.getItem("projects");
        if (savedProjects) {
            setProjects(JSON.parse(savedProjects));
        }
    }, []);

    // ---------------- Save Projects ----------------
    useEffect(() => {
        if (projects.length > 0) {
            localStorage.setItem("projects", JSON.stringify(projects));
        } else {
            localStorage.removeItem("projects");
        }
    }, [projects]);

    // ---------------- Handlers ----------------
    const handleClose = () => {
        setShowModal(false);
        setCurrentProject(null);
        resetForm();
    };

    const resetForm = () => {
        setName("");
        setStartMonth("");
        setStartYear("");
        setEndMonth("");
        setEndYear("");
        setDescription("");
        setSelectedSkills([]);
        setSkillInput("");
        setUrl("");
    };

    const handleSave = (e) => {
        e.preventDefault();

        const newProject = {
            id: currentProject ? currentProject.id : Date.now(),
            name,
            startMonth,
            startYear,
            endMonth,
            endYear,
            description,
            skills: selectedSkills,
            url,
        };

        if (currentProject) {
            setProjects(projects.map((p) => (p.id === currentProject.id ? newProject : p)));
        } else {
            setProjects([...projects, newProject]);
        }

        handleClose();
    };

    const handleEdit = (project) => {
        setCurrentProject(project);
        setName(project.name);
        setStartMonth(project.startMonth);
        setStartYear(project.startYear);
        setEndMonth(project.endMonth);
        setEndYear(project.endYear);
        setDescription(project.description);
        setSelectedSkills(project.skills || []);
        setUrl(project.url);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        setProjects(projects.filter((p) => p.id !== id));
    };

    const handleSkillSelect = (skill) => {
        if (!selectedSkills.includes(skill)) {
            setSelectedSkills([...selectedSkills, skill]);
        }
        setSkillInput("");
    };

    const removeSkill = (skill) => {
        setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    };

    // ---------------- UI ----------------
    return (
        <div className="project-container container my-4 mx-1 border col-md-12 p-3">
            <div className="d-flex justify-content-between align-items-center p-2">
                <h4 className="m-0">Projects</h4>
                <button className="btn  btn-md" onClick={() => setShowModal(true)}>+ Add</button>
            </div>

            <div className="project-list">
                {projects.length > 0 ? (
                    projects.map((project) => (
                        <div
                            key={project.id}
                            className="d-flex align-items-start p-3 mb-3"
                            style={{ background: "#fff", border: "0.4px solid gray", borderRadius: "3px" }}
                        >
                            <div className="flex-grow-1">
                                <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="fw-semibold mb-1">{project.name || "Untitled Project"}</h6>
                                    <div>
                                        <Button
                                            variant=""
                                            size="sm"
                                            onClick={() => handleEdit(project)}
                                            className="text-muted me-2"
                                        >
                                            <MdEdit />
                                        </Button>
                                        <Button
                                            variant=""
                                            size="sm"
                                            onClick={() => handleDelete(project.id)}
                                            className="text-muted"
                                        >
                                            <i className="fa fa-trash"></i>
                                        </Button>
                                    </div>
                                </div>

                                {project.url && (
                                    <p className="mb-0" style={{ fontSize: "14px", fontWeight: "bold" }}>
                                        <a href={project.url} target="_blank" rel="noreferrer" style={{ textDecoration: "underline", color: "#253c69" }}>
                                            <GrLinkNext />    View Project
                                        </a>
                                    </p>
                                )}


                                <p className="mb-2 text-muted" style={{ fontSize: "14px" }}>
                                    <i className="bi bi-calendar-event text-primary"></i>
                                    <span style={{ fontWeight: 500 }}>
                                        {project.startMonth} {project.startYear}
                                    </span>
                                    <span className="mx-1">—</span>
                                    <span style={{ fontWeight: 500 }}>
                                        {project.endMonth} {project.endYear}
                                    </span>
                                </p>

                                {project.description && (
                                    <p className="mb-0 col-md-8" style={{ fontSize: "14px" }}>
                                        {project.description}
                                    </p>
                                )}

                                {project.skills?.length > 0 && (
                                    <div className="d-flex flex-wrap gap-2 my-2">
                                        {project.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 rounded-pill m-1 btn btn-outline-secondary btn-sm"
                                                style={{
                                                    backgroundColor: "#f1f3f4",
                                                    fontSize: "13px",
                                                    fontWeight: 500,
                                                    color: "#333",
                                                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                                                    //   transform: `rotate(${(index % 2 === 0 ? 2 : -2)}deg)`, // हल्का zig-zag
                                                    display: "inline-block",
                                                }}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                )}



                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted">No projects added yet.</p>
                )}
            </div>

            {/* Modal */}
            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{currentProject ? "Edit Project" : "Add Project"}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSave}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Project Name</Form.Label>
                            <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Duration</Form.Label>
                            <div className="d-flex gap-2">
                                <Form.Select value={startMonth} onChange={(e) => setStartMonth(e.target.value)}>
                                    <option value="">Start Month</option>
                                    {months.map((m, i) => <option key={i} value={m}>{m}</option>)}
                                </Form.Select>
                                <Form.Select value={startYear} onChange={(e) => setStartYear(e.target.value)}>
                                    <option value="">Start Year</option>
                                    {years.map((y, i) => <option key={i} value={y}>{y}</option>)}
                                </Form.Select>
                                <Form.Select value={endMonth} onChange={(e) => setEndMonth(e.target.value)}>
                                    <option value="">End Month</option>
                                    {months.map((m, i) => <option key={i} value={m}>{m}</option>)}
                                </Form.Select>
                                <Form.Select value={endYear} onChange={(e) => setEndYear(e.target.value)}>
                                    <option value="">End Year</option>
                                    {years.map((y, i) => <option key={i} value={y}>{y}</option>)}
                                </Form.Select>
                            </div>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Skills</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Type a skill and press Enter"
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        if (skillInput.trim()) handleSkillSelect(skillInput.trim());
                                    }
                                }}
                            />
                            <div className="d-flex flex-wrap mt-2">
                                {skillSuggestions
                                    .filter((s) => s.toLowerCase().includes(skillInput.toLowerCase()) && !selectedSkills.includes(s))
                                    .map((s, i) => (
                                        <Button key={i} variant="outline-primary" size="sm" className="me-2 mb-2" onClick={() => handleSkillSelect(s)}>
                                            {s}
                                        </Button>
                                    ))}
                            </div>
                            <div className="d-flex flex-wrap mt-2">
                                {selectedSkills.map((s, i) => (
                                    <span key={i} className="badge bg-secondary me-2 mb-2" style={{ cursor: "pointer" }} onClick={() => removeSkill(s)}>
                                        {s} ❌
                                    </span>
                                ))}
                            </div>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Project Link</Form.Label>
                            <Form.Control type="url" value={url} onChange={(e) => setUrl(e.target.value)} />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                        <Button type="submit" variant="primary">Save</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
}

export default Project;
