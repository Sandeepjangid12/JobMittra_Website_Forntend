import React from "react";
import Dashnav from "./Dashnav";
import { Link } from "react-router-dom";


function Notifications() {
  const notifications = [
    { id: 1, text: "New enquiry received" },
    { id: 2, text: "Profile updated successfully" },
    { id: 3, text: "Server maintenance scheduled" },
  ];

  return (

    <>
      <Dashnav />


      <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
        <div className="bg-white p-5 rounded-4 shadow-lg text-center" style={{ maxWidth: "500px" }}>

          {/* Icon */}
          <div className="mb-3">
            <i className="fa-solid fa-briefcase fa-4x " style={{ backgroundColor: "white", color: "#2c4a85" }}></i>
          </div>

          {/* Heading */}
          <h3 className="fw-bold">No Opportunities Available</h3>

          {/* Subtext */}
          <p className="text-muted">
            Looks like there are no job openings right now. Keep checking back,
            or explore new categories.
          </p>

          {/* Button */}
          <Link
            to="/Home"
            className="btn"
            style={{ backgroundColor: "#2c4a85", color: "white" }}
          >
            <i className="fa-solid fa-magnifying-glass"></i> Browse Jobs
          </Link>

        </div>
      </div>


    </>
  );
}

export default Notifications;
