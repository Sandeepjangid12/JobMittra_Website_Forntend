import "./nav.css";

import { Link } from "react-router-dom";



import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faBell,
  faEnvelope,

} from "@fortawesome/free-solid-svg-icons";

import Dropdown from "../Home/login/Dropdown";



function Dashnav() {




  return (


    <>



      <div className="  ">

 
  <div className=" row">
        {/* Page Header */}
        <div
          className=" max col-md-12 d-flex justify-content-between align-items-center pb-3 shadow-lg"
          style={{ borderBottom: "2px solid #ccc" }}
        >
          {/* ==== Left Section: Logo + Navigation ==== */}
          
          <div className="d-flex align-items-center">
            {/* Logo */}
            <div className="header-logo mt-2 ">
              <a href="/Home">
                <img
                  src="assets/images/logo/jobmitr.png"
                  alt="Site Logo"
                  style={{
                    marginLeft: "px",
                    height: "4.3rem",
                    width:"9.3rem"
                  }}
                />
              </a>
            </div>

            {/* Navigation */}
            <ul className=" nav ms-4 d-flex align-items-center">
              <li className="nav-item">
                <Link
                  className="  custom-btn nav-link fw-bold text-white mt-2"
                  to="/dashboard"
                >
                  Home
                </Link>
              </li>
              <li className=" custom-btn nav-item">
                <Link className="nav-link fw-bold text-white mt-1" to="/job-list">
                  Apply For New Job
                </Link>
              </li>
              <li className=" custom-btn nav-item">
                <Link
                  className="nav-link fw-bold text-white mt-1"
                  to="/AppliedJob"
                >
                  Applied Job
                </Link>
              </li>
            </ul>
          </div>




          {/* ==== Right Section: Icons ==== */}
          <div
            className="d-flex gap-4 align-items-center "
            style={{ fontSize: "20px" }}
          >
            {/* 🔔 Notification Icon (without modal) */}
            <div
              className="icon-wrapper  mt-2"
              style={{ position: "relative", display: "inline-block", marginRight: "1rem" }}
            >
              <Link to="/Notifications" style={{ color: "white" }}>
                <FontAwesomeIcon
                  icon={faBell}
                  style={{ cursor: "pointer" }}
                />
              </Link>
              <span className="tooltip">Notifications</span>
            </div>

            {/* ✉️ Envelope Icon */}
            <div
              className="icon-wrapper mt-2"
              style={{ position: "relative", display: "inline-block", marginRight: "1rem" }}
            >
              <Link to="/Message" style={{ color: "white" }}>
                <FontAwesomeIcon
                  icon={faEnvelope}
                  style={{ cursor: "pointer" }}
                />
              </Link>
              <span className="tooltip">Message</span>

            </div>


            {/* 👤 User Drawer (only this modal kept) */}
            <div className=" col-auto order-lg-3">
              <Dropdown/>
              
            </div>
          </div>
        </div>
      </div>








   </div> </>
  )
}

export default Dashnav
