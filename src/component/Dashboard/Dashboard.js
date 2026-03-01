
import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import "./Modal.css";
import Dashnav from "./Dashnav";
import Dash_footer from "./Dash_footer";


// Register charts
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Dashboard() {
  // Jobs Chart (Bar)
  const data = {
    labels: ["Applied", "Successful", "Rejected", "Processing"],
    datasets: [
      {
        label: "Jobs Status",
        data: [12, 8, 5, 7],
        backgroundColor: ["#4CAF50", "#2196F3", "#F44336", "#FFC107"],
      },
    ],
  };

  // Doughnut Chart Data
  const doughnutData = {
    labels: ["Search Job", "Visit Website", "Login", "Profile Visit"],
    datasets: [
      {
        label: "User Activity",
        data: [40, 25, 20, 15], // dummy data
        backgroundColor: ["#2196F3", "#4CAF50", "#FFC107", "#9C27B0"],
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Job Application Status" },
    },
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: "right" },
      title: { display: true, text: "User Activities" },
    },
  };

  return (
    <>
    
  <Dashnav/>

     <div className=" container col-md-12 ">
           <div className=" row  ">

      <div className="dashboard">
        <div className="container my-4  border border-2 rounded shadow-m " style={{height:"60rem"}}>
            <h4 className="my-4">Job Dashboard</h4>
          {/* Main Content */}
          <div className="main">
            {/* Top Navbar */}
            {/* <header className="navbar">
              <input type="text" placeholder="Search jobs..." />
              <div className="nav-right">
                
              </div>
            </header> */}

            {/* Stats Cards */}
            <div className="cards">
              <div className="card success">
                ✅ Successful Jobs <h3>8</h3>
              </div>
              <div className="card applied">
                📌 Applied Jobs <h3>12</h3>
              </div>
              <div className="card rejected">
                ❌ Rejected Jobs <h3>5</h3>
              </div>
              <div className="card processing">
                ⏳ Processing Jobs <h3>7</h3>
              </div>
            </div>

            {/* Charts Row */}
            <div className="charts-row " style={{ display: "flex", gap: "12rem", justifyContent: "center" }}>
              {/* Bar Chart */}
              <div className="chart-container " style={{ width: "400px", height: "300px" }}>
                <Bar data={data} options={{ ...options, maintainAspectRatio: false }} />
              </div>

              {/* Doughnut Chart */}
              <div className="chart-container " style={{ width: "450px", height: "350px" }}>
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </div>

            {/* Latest Jobs Table */}
            <div className="table-container">
              <h3>Latest Job Applications</h3>
              <table>
                <thead>
                  <tr>
                    <th>Position</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Date Applied</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Frontend Developer</td>
                    <td>Google</td>
                    <td>✅ Success</td>
                    <td>15-08-2025</td>
                  </tr>
                  <tr>
                    <td>Backend Engineer</td>
                    <td>Amazon</td>
                    <td>⏳ Processing</td>
                    <td>10-08-2025</td>
                  </tr>
                  <tr>
                    <td>UI/UX Designer</td>
                    <td>Microsoft</td>
                    <td>❌ Rejected</td>
                    <td>08-08-2025</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      </div></div>
    </>
  );
}

export default Dashboard;






// import React from "react";
// import "./Modal.css";
// import Dashnav from "./Dashnav";
// import {
//   FaUser,
//   FaBriefcase,
//   FaBell,
//   FaCog,
//   FaSignOutAlt,
// } from "react-icons/fa";

// function Dashboard() {
//   return (
//     <>
//     <Dashnav/>
//     <div className="dashboard-container">
//       {/* Sidebar */}
//       <aside className="sidebar">
//         <h2 className="logo">Keller</h2>
//         <ul className="menu">
//           <li><FaUser /> Profile</li>
//           <li><FaBriefcase /> My Jobs</li>
//           <li><FaBell /> Notifications</li>
//           <li><FaCog /> Settings</li>
//         </ul>
//         {/* <button className="logout-btn"><FaSignOutAlt /> Logout</button> */}
//       </aside>

//       {/* Main Content */}
//       <main className="main-content">
//         <header className="header">
//           {/* <h1>Welcome Back 👋</h1>
//           <p>Here’s your job application overview</p> */}
//         </header>

//         {/* Stats Section */}
//         <section className="stats">
//           <div className="card applied">
//             <link to="Appliedjob"></link><h3>Applied</h3>
//             <p>12</p>
//           </div>
//           <div className="card interview">
//             <h3>Interviews</h3>
//             <p>5</p>
//           </div>
//           <div className="card offers">
//             <h3>Offers</h3>
//             <p>2</p>
//           </div>
//           <div className="card rejected">
//             <h3>Rejected</h3>
//             <p>3</p>
//           </div>
//         </section>

//         {/* Recent Jobs */}
//         <section className="jobs-section">
//           <h2>Recent Applications</h2>
//           <div className="job-card">
//             <h4>Frontend Developer</h4>
//             <p>Google - Applied on 15 Aug</p>
//             <span className="status processing">Processing</span>
//           </div>
//           <div className="job-card">
//             <h4>Backend Developer</h4>
//             <p>Amazon - Applied on 12 Aug</p>
//             <span className="status success">Selected</span>
//           </div>
//           <div className="job-card">
//             <h4>UI/UX Designer</h4>
//             <p>Microsoft - Applied on 10 Aug</p>
//             <span className="status rejected">Rejected</span>
//           </div>
//         </section>
//       </main>
//     </div>

//     </>
//   );
// }

// export default Dashboard;

















// import React, { useState, useRef, useEffect } from "react";
// import "./Modal.css";

// import { Link } from "react-router-dom";
// import { faUser as faUserRegular } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import Dashnav from "./Dashnav";
// // import {
// //   faBell,
// //   faEnvelope,
// //   faCircleUser,
// //   faGear,
// //   faCircleQuestion,
// //   faLock,
// // } from "@fortawesome/free-solid-svg-icons";

// function Dashboard() {
//   const [jobs, setJobs] = useState([
//     {
//       id: 1,
//       title: "Frontend Developer",
//       company: "ABC Pvt Ltd",
//       location: "Jaipur",
//       status: "Active",
//       salary: "₹25,000",
//       description: "React.js developer required with 1-2 years experience."
//     },
//     {
//       id: 2,
//       title: "Backend Developer",
//       company: "XYZ Pvt Ltd",
//       location: "Delhi",
//       status: "Processing",
//       salary: "₹35,000",
//       description: "Node.js + MongoDB developer required."
//     },
//     {
//       id: 3,
//       title: "UI/UX Designer",
//       company: "DesignHub",
//       location: "Remote",
//       status: "Rejected",
//       salary: "₹20,000",
//       description: "Creative designer with Figma skills."
//     }
//   ]);

//   const [filter, setFilter] = useState("All");

//   const filteredJobs =
//     filter === "All" ? jobs : jobs.filter((job) => job.status === filter);
  

//   return (
//     <>

//       <Dashnav />

//       <div className=" ">


       

//     <div className="container mt-4">
//       <h2 className="mb-4">Job Dashboard</h2>

//       {/* Filter Dropdown */}
//       <div className="mb-3">
//         <select
//           className="form-select w-25"
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         >
//           <option value="All">All Jobs</option>
//           <option value="Active">Active</option>
//           <option value="Processing">Processing</option>
//           <option value="Rejected">Rejected</option>
//         </select>
//       </div>

//       {/* Job List */}
//       <div className="row">
//         {filteredJobs.map((job) => (
//           <div key={job.id} className="col-md-4 mb-3">
//             <div className="card shadow-sm p-3">
//               <h5>{job.title}</h5>
//               <p>
//                 <b>Company:</b> {job.company}
//               </p>
//               <p>
//                 <b>Location:</b> {job.location}
//               </p>
//               <p>
//                 <b>Salary:</b> {job.salary}
//               </p>
//               <p>
//                 <b>Status:</b> {job.status}
//               </p>
//               <p>{job.description}</p>

//               {/* Edit & Delete */}
//               <div className="d-flex justify-content-between">
//                 <button className="btn btn-primary btn-sm">Edit</button>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => setJobs(jobs.filter((j) => j.id !== job.id))}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>





        

//       </div>
//     </>
//   );
// }

// export default Dashboard;



















