


import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faGrip, faUser as faUserRegular, faLock, faGear, faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
import Dropdown from "./Home/login/Dropdown";

function Header() {




  return (
    <header className="header">
      <div className="container">
        <div className="row justify-content-between align-items-center">

          {/* Logo */}
          <div className="col">
            <div className="header-logo">
              <Link to="/Home">
                <img  src="assets/images/logo/jobmitr.png" alt="Site Logo"  style={{
                    marginLeft: "-50px",
                    height: "4.5rem",
                    width:"13.5rem"
                  }} />
              </Link>
            </div>
          </div>

          {/* Account / Profile */}
          <div className="col-auto order-lg-3" style={{ color: "white" }}>

            <Dropdown/>
          
          </div>
             {/* ✅ Main Menu */}
          <nav id="main-menu" className="main-menu col-lg-auto order-lg-2">
            <ul>
              <li className="has-children text-white"><a href="/Home" >Home</a>
                <ul className="sub-menu">
                  <li><a href="/Home">Home One</a></li>

                  {/* <li> <a href="/Home_2">Home Two</a></li> */}
                </ul>
              </li>
              <li className="has-children"><a href="/job-list">Jobs</a>
                <ul className="sub-menu">
                  <li><a href="/job-list">Job List</a></li>
                  {/* <li>  <a href="/job-single">Job Single</a></li> */}
                </ul>
              </li>
              <li><a href="/Company-list">Company</a>
                <ul className="sub-menu">
                  <li><a href="/Company-list">Company List</a></li>
                  <li><a href="/company-single">Company Single</a></li>
                  <li><a href="/create-job">Create Job</a></li>
                </ul>
              </li>
              <li><a href="#">Pages</a>
                <ul className="sub-menu">
                  <li><a href="About">About Us</a></li>
                  <li><a href="faq">FAQ'S</a></li>
                  <li><a href="/Pricing">Pricing</a></li>
                </ul>
              </li>
              <li><a href="/blog-t">Blog</a>
                <ul className="sub-menu">
                  <li><a href="/blog-t">Blog</a></li>
                  <li><a href="/Sidebar">Blog Right Sidebar</a></li>
                  <li><a href="/blog-single">Blog Single</a></li>
                </ul>
              </li>
              <li><a href="/contact">Contact us</a></li>
            </ul>
          </nav>

        </div>
      </div>
    </header>
  );
}

export default Header;


