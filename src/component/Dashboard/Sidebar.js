import React from "react";
import "./sidebar.css";

export default function Sidebar({ profilePic }) {
  return (
    <div className="drawer-icon">
      {/* Hamburger bars */}
      <div className="drawer-bars">
        <div className="bar bar1"></div>
        <div className="bar bar2"></div>
        <div className="bar bar3"></div>
      </div>

      {/* Profile Pic */}
      <div className="icon-img-wrapper">
        <img
          alt="user profile"
          className="icon-img"
          src={
            profilePic
              ? profilePic
              : "https://static.naukimg.com/s/0/0/i/ni-gnb-revamped/userdp_v1.svg"
          }
        />
      </div>
    </div>
  );
}
