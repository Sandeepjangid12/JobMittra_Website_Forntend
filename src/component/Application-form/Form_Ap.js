// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Form_Ap.css"; 

// function Form_Ap() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     address: "",
//     position: "",
//     salary: "",
//     availableFrom: "",
//     qualification: "",
//     skills: "",
//     experience: "",
//     resume: null,
//     certificates: null
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     setFormData({
//       ...formData,
//       [name]: files ? files[0] : value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert("Application Submitted Successfully!");
//   };

//   return (
//     <div classNameName="container mt-2 mb-2 form-container shadow-lg p-4 rounded">
//       <h2 classNameName="text-center mb-4 form-title">Job Application Form</h2>
//       <form onSubmit={handleSubmit}>

//         <h5 classNameName="section-title">Personal Details</h5>
//         <div classNameName="row mb-2">
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Full Name</label>
//             <input type="text" name="fullName" classNameName="form-control border" value={formData.fullName} onChange={handleChange} required />
//           </div>
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Email</label>
//             <input type="email" name="email" classNameName="form-control border" value={formData.email} onChange={handleChange} required />
//           </div>
//         </div>
//         <div classNameName="row mb-2">
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Phone</label>
//             <input type="text" name="phone" classNameName="form-control border" value={formData.phone} onChange={handleChange} required />
//           </div>
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Address</label>
//             <input type="text" name="address" classNameName="form-control border" value={formData.address} onChange={handleChange} />
//           </div>
//         </div>

      
//         <h5 classNameName="section-title">Job Details</h5>
//         <div classNameName="row mb-2">
//           <div classNameName="col-md-4">
//             <label classNameName="form-label">Position Applied For</label>
//             <input type="text" name="position" classNameName="form-control border" value={formData.position} onChange={handleChange} required />
//           </div>
//           <div classNameName="col-md-4">
//             <label classNameName="form-label">Expected Salary</label>
//             <input type="number" name="salary" classNameName="form-control" value={formData.salary} onChange={handleChange} />
//           </div>
//           <div classNameName="col-md-4">
//             <label classNameName="form-label">Available From</label>
//             <input type="date" name="availableFrom" classNameName="form-control" value={formData.availableFrom} onChange={handleChange} />
//           </div>
//         </div>


//         <h5 classNameName="section-title">Qualifications</h5>
//         <div classNameName="mb-2">
//           <label classNameName="form-label">Highest Qualification</label>
//           <input type="text" name="qualification" classNameName="form-control border" value={formData.qualification} onChange={handleChange} />
//         </div>
//         <div classNameName="mb-2">
//           <label classNameName="form-label">Skills</label>
//           <textarea name="skills" classNameName="form-control" rows="3" value={formData.skills} onChange={handleChange}></textarea>
//         </div>


//         <h5 classNameName="section-title">Experience</h5>
//         <div classNameName="mb-2">
//           <label classNameName="form-label">Previous Work Experience</label>
//           <textarea name="experience" classNameName="form-control" rows="3" value={formData.experience} onChange={handleChange}></textarea>
//         </div>

//         <h5 classNameName="section-title">Documents</h5>
//         <div classNameName="row mb-2">
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Upload Resume</label>
//             <input type="file" name="resume" classNameName="form-control" onChange={handleChange} accept=".pdf,.doc,.docx" required />
//           </div>
//           <div classNameName="col-md-6">
//             <label classNameName="form-label">Upload Certificates</label>
//             <input type="file" name="certificates" classNameName="form-control" onChange={handleChange} accept=".pdf,.jpg,.png" multiple />
//           </div>
//         </div>

     
//         <div classNameName="text-center">
//           <button type="submit" classNameName="btn btn-primary btn-lg submit-btn">Submit Application</button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Form_Ap;
