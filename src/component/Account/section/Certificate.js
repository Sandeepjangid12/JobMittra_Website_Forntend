import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { MdEdit } from "react-icons/md";
    import { openDB } from 'idb';
function Certificate() {
    const [show, setShow] = useState(false);
    const [previewShow, setPreviewShow] = useState(false); // for full preview modal
    const [previewSrc, setPreviewSrc] = useState("");
    const [certificates, setCertificates] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        completionId: "",
        url: "",
        validityFromMonth: "",
        validityFromYear: "",
        validityToMonth: "",
        validityToYear: "",
        noExpiry: false,
        file: null,       // uploaded file
        fileUrl: "",      // preview URL
    });


    

    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    useEffect(() => {
        const saved = localStorage.getItem("certificates");
        if (saved && saved !== "[]") {
            try {
                setCertificates(JSON.parse(saved));
            } catch (err) {
                console.error("LocalStorage parse error:", err);
            }
        }
    }, []);




    useEffect(() => {
        localStorage.setItem("certificates", JSON.stringify(certificates));
    }, [certificates]);



    const handleSave = () => {
        if (editingId) {
            const updatedCertificates = certificates.map((c) =>
                c.id === editingId ? { ...formData, id: editingId } : c
            );
            setCertificates(updatedCertificates);
        } else {
            const newCert = { ...formData, id: Date.now() };
            setCertificates([...certificates, newCert]);
        }

        setFormData({
            name: "",
            completionId: "",
            url: "",
            validityFromMonth: "",
            validityFromYear: "",
            validityToMonth: "",
            validityToYear: "",
            noExpiry: false,
            file: null,
            fileUrl: "",
        });
        setEditingId(null);
        handleClose();
    };

    const handleEdit = (id) => {
        const certToEdit = certificates.find((c) => c.id === id);
        if (certToEdit) {
            setFormData(certToEdit);
            setEditingId(id);
            handleShow();
        }
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this certificate?")) {
            setCertificates(certificates.filter((c) => c.id !== id));
        }
    };

    const handlePreview = (src) => {
        setPreviewSrc(src);
        setPreviewShow(true);
    };
    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target;

        if (name === "file" && files[0]) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({
                    ...formData,
                    file: file,
                    fileUrl: reader.result // Base64 string
                });
            };
            reader.readAsDataURL(file);
        } else {
            setFormData({
                ...formData,
                [name]: type === "checkbox" ? checked : value,
            });
        }
    };



















    return (
        <>
            <div className="container mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold">Certifications</h6>
                    <Button variant="" className="p-0" onClick={handleShow}>+ Add</Button>
                </div>

                {certificates.length > 0 ? (
                    certificates.map((cert) => (
                        <div
                            key={cert.id}
                            className="d-flex align-items-start p-3 mb-3 shadow-sm"
                            style={{
                                background: "#fff",
                                borderRadius: "10px",
                                border: "1px solid #e0e0e0",
                            }}
                        >
                            {/* Thumbnail */}
                            <div style={{ cursor: cert.fileUrl ? "pointer" : "default" }} onClick={() => cert.fileUrl && handlePreview(cert.fileUrl)}>
                                <img
                                    src={cert.fileUrl || `https://via.placeholder.com/60?text=Cert`}
                                    alt="certificate"
                                    style={{
                                        width: "60px",
                                        height: "60px",
                                        marginRight: "20px",
                                        objectFit: "cover",
                                        borderRadius: "8px",
                                        background: "#f5f5f5",
                                    }}
                                />
                            </div>

                            <div className="flex-grow-1">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h6 className="fw-bold mb-0">{cert.name || "Untitled Certificate"}</h6>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-md" onClick={() => handleEdit(cert.id)}>
                                            <MdEdit />
                                        </button>
                                        <button className="btn btn-md" onClick={() => handleDelete(cert.id)}>
                                            <i className="fa fa-trash"></i>
                                        </button>
                                    </div>
                                </div>

                                {cert.completionId && (
                                    <p className="mb-1 text-muted" style={{ fontSize: "14px" }}>
                                        <b>ID:</b> {cert.completionId}
                                    </p>
                                )}

                                {cert.url && (
                                    <p className="mb-1">
                                        <a href={cert.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "14px", color: "black", fontWeight: "500" }}>
                                            🔗 View Certificate
                                        </a>
                                    </p>
                                )}

                                {cert && (cert.noExpiry || cert.validityFromMonth || cert.validityFromYear) && (
                                    <p className="mb-0 text-muted" style={{ fontSize: "14px" }}>
                                        {cert.noExpiry
                                            ? "✅ Does not expire"
                                            : `Valid from ${cert.validityFromMonth || 'N/A'} ${cert.validityFromYear || 'N/A'}${cert.validityToMonth && cert.validityToYear
                                                ? ` to ${cert.validityToMonth} ${cert.validityToYear}`
                                                : ""
                                            }`}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted">No certificates added yet.</p>
                )}

                {/* Add/Edit Modal */}
                <Modal show={show} onHide={handleClose} size="lg" centered>
                    <Modal.Header closeButton>
                        <Modal.Title>{editingId ? "Edit Certificate" : "Add Certificate"}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Certificate Name</Form.Label>
                                <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter certificate name" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Completion ID</Form.Label>
                                <Form.Control type="text" name="completionId" value={formData.completionId} onChange={handleChange} placeholder="Enter completion ID" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Certificate URL</Form.Label>
                                <Form.Control type="url" name="url" value={formData.url} onChange={handleChange} placeholder="Enter certificate URL" />
                            </Form.Group>

                            {/* File Upload */}
                            {/* File Upload */}
                            <Form.Group className="mb-3">
                                <Form.Label>Upload Certificate</Form.Label>
                                <Form.Control
                                    type="file"
                                    name="file"
                                    accept="image/*,application/pdf"
                                    onChange={handleChange}
                                />
                                {formData.fileUrl && (
                                    <div className="mt-2 d-flex align-items-center gap-2">
                                        <img
                                            src={formData.fileUrl}
                                            alt="preview"
                                            style={{ maxHeight: "150px" }}
                                        />
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => setFormData({ ...formData, file: null, fileUrl: "" })}
                                        >
                                            x Remove
                                        </Button>
                                    </div>
                                )}
                            </Form.Group>


                            {/* Validity */}
                            <Form.Group className="mb-3">
                                <Form.Label>Validity</Form.Label>
                                <div className="d-flex gap-2">
                                    <Form.Select name="validityFromMonth" value={formData.validityFromMonth} onChange={handleChange}>
                                        <option value="">Month</option>
                                        {months.map((m) => <option key={m} value={m}>{m}</option>)}
                                    </Form.Select>
                                    <Form.Control type="number" name="validityFromYear" value={formData.validityFromYear} onChange={handleChange} placeholder="Year" />
                                    <span className="align-self-center">to</span>
                                    <Form.Select name="validityToMonth" value={formData.validityToMonth} onChange={handleChange} disabled={formData.noExpiry}>
                                        <option value="">Month</option>
                                        {months.map((m) => <option key={m} value={m}>{m}</option>)}
                                    </Form.Select>
                                    <Form.Control type="number" name="validityToYear" value={formData.validityToYear} onChange={handleChange} placeholder="Year" disabled={formData.noExpiry} />
                                </div>
                            </Form.Group>

                            <Form.Check type="checkbox" label="This certification does not expire" name="noExpiry" checked={formData.noExpiry} onChange={handleChange} />
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                        <Button variant="primary" onClick={handleSave}>Save</Button>
                    </Modal.Footer>
                </Modal>

                {/* Full Preview Modal */}
                <Modal show={previewShow} onHide={() => setPreviewShow(false)} centered size="lg">
                    <Modal.Body className="text-center">
                        {previewSrc.endsWith(".pdf") ? (
                            <embed src={previewSrc} type="application/pdf" width="100%" height="500px" />
                        ) : (
                            <img src={previewSrc} alt="certificate" style={{ maxWidth: "100%", maxHeight: "500px" }} />
                        )}
                    </Modal.Body>
                </Modal>
            </div>
        </>
    );
}

export default Certificate;
