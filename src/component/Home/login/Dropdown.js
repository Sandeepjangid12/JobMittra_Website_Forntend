// import "./nav.css";
import React, { useState, useRef, useEffect } from "react";  // ✅ FIX
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { CiCircleRemove } from "react-icons/ci";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGrip } from "@fortawesome/free-solid-svg-icons";
import {
    faBell,
    faEnvelope,
    faCircleUser,
    faGear,
    faCircleQuestion,
    faLock,
} from "@fortawesome/free-solid-svg-icons";
import { faUser as faUserRegular } from "@fortawesome/free-regular-svg-icons";



function Dropdown() {

    const [profilePic, setProfilePic] = useState(
        localStorage.getItem("profilePic") || null
    );
    const toggleUserDropdown = () => setIsUserOpen(!isUserOpen);

    useEffect(() => {
        // listener for profile pic changes
        const handleProfileUpdate = (e) => {
            setProfilePic(e.detail);
        };

        window.addEventListener("profilePicChanged", handleProfileUpdate);

        // cleanup on unmount
        return () => {
            window.removeEventListener("profilePicChanged", handleProfileUpdate);
        };
    }, []);



    const [profile, setProfile] = useState({
        name: "Sandeep Jangid",
        email: "sandeepjangid0012@gmail.com",
        phone: "+91 9876543210",
        location: "Baran, India",
        dob: "1999-05-20",
        profilePic: "assets/images/avatar/1.png", // default ya user uploaded
    });

    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);


    // initial value from localStorage (fallback to default avatar)

    useEffect(() => {
        // handler for custom same-window updates
        const onProfilePicChanged = (e) => {
            // e.detail will contain the base64 string or null
            const newPic = e?.detail ?? localStorage.getItem("profilePic") ?? "assets/images/avatar/1.png";
            setProfilePic(newPic);
        };

        // handler for storage events from other tabs/windows
        const onStorage = (e) => {
            if (e.key === "profilePic") {
                setProfilePic(e.newValue ?? "assets/images/avatar/1.png");
            }
        };

        window.addEventListener("profilePicChanged", onProfilePicChanged);
        window.addEventListener("storage", onStorage);

        // cleanup
        return () => {
            window.removeEventListener("profilePicChanged", onProfilePicChanged);
            window.removeEventListener("storage", onStorage);
        };
    }, []);
    const handleLogout = () => { localStorage.removeItem("user"); window.dispatchEvent(new Event("storage")); setUser(null); setIsUserOpen(false); };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userDrawerRef.current && !userDrawerRef.current.contains(event.target)) {
                setIsUserOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);


    const [name, setName] = useState("");
    const username = localStorage.getItem("username") || "Guest";

    const navigate = useNavigate();


    // ✅ Sirf user drawer ke liye state & ref rakha
    const [isUserOpen, setIsUserOpen] = useState(false);
    const userDrawerRef = useRef(null);

    // ✅ Close drawer on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                userDrawerRef.current &&
                !userDrawerRef.current.contains(event.target)
            ) {
                setIsUserOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // ✅ Alerts
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");


    return (
        <div
            className="d-flex gap-4 align-items-center "
            style={{ fontSize: "20px" }}
        >


            <div className="col-auto order-lg-3">
                {user ? (   // ✅ पहले user check करें
                    <div className="icon-wrapper mt-2" style={{ position: "relative", display: "inline-block", marginRight: "1.87rem" }}>
                        <a onClick={() => setIsUserOpen(!isUserOpen)}>
                            <img
                                src={profilePic || "assets/images/avatar/1.png"}
                                alt="User"
                                className="rounded-circle"
                                style={{ width: "25px", height: "25px" }}
                            />
                        </a>
                        <div className="dropdown" style={{ position: "relative" }}>

                            {/* ⬇️ Dropdown (button ke niche hi) */}
                            {isUserOpen && (
                                <div
                                    className="dropdown-box shadow"
                                >
                                    <div style={{ position: "relative" }}>
                                        <button
                                            onClick={() => setIsUserOpen(false)}
                                            style={{
                                                color: "black",
                                                //   border: "1px solid black",
                                                background: "transparent",
                                                position: "absolute", // ✅ fixed position inside parent
                                                top: "-28px",          // 👆 distance from top
                                                right: "-28px",        // 👉 distance from right
                                                fontSize: "27px",
                                                cursor: "pointer",
                                                //   borderRadius: "50%",
                                            }}
                                        >
                                            <CiCircleRemove />
                                        </button>

                                        {/* 🔽 your modal/sidebar content goes here */}
                                    </div>



                                    {/* Profile Header */}



                                    <div className="dropdown-header d-flex align-items-center mt-2">
                                        {user ? (
                                            <>
                                                <Link to="/profile">
                                                    <img
                                                        src={profilePic || "assets/images/avatar/1.png"}
                                                        alt="User"
                                                        className="rounded-circle"
                                                    // style={{ width: "20px", height: "30px" }}
                                                    />
                                                </Link>
                                                <div className="ms-2">
                                                    <h6 className="mb-0">
                                                        {user.name}
                                                    </h6>

                                                    <span className="fs-12 fw-medium text-muted">{user.email}</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="ms-2">
                                                <h6 className="mb-0">Guest User</h6>
                                                <span className="fs-12 fw-medium text-muted">Please login</span>
                                            </div>
                                        )}
                                    </div>






                                    <hr />

                                    {/* Menu Items */}
                                    <div className="icon-menu my-2">
                                        <div className="icon-item mb-2">
                                            <Link to="/dashboard" className="text-decoration-none">
                                                <FontAwesomeIcon icon={faGrip} /> Dashboard
                                            </Link>
                                        </div>
                                        <div className="icon-item mb-2">
                                            <Link to="/profile" className="text-decoration-none text-dark">
                                                <FontAwesomeIcon icon={faUserRegular} /> Profile
                                            </Link>
                                        </div>
                                        <div className="icon-item mb-2">
                                            <Link to="/privacy" className="text-decoration-none text-dark">
                                                <FontAwesomeIcon icon={faLock} /> Privacy Center
                                            </Link>
                                        </div>
                                        <div className="icon-item mb-2">
                                            <Link to="/settings" className="text-decoration-none text-dark">
                                                <FontAwesomeIcon icon={faGear} /> Settings
                                            </Link>
                                        </div>
                                        <div className="icon-item mb-2">
                                            <Link to="/help" className="text-decoration-none text-dark">
                                                <FontAwesomeIcon icon={faCircleQuestion} /> Help
                                            </Link>
                                        </div>

                                        <hr />

                                        {/* Logout */}
                                        {/* Logout */}
                                        <Link
                                            to="/home"
                                            className="btn btn-custom d-flex justify-content-center align-items-center  px-1"
                                            style={{border:"0.8px dashed #253c69"}}
                                            onClick={() => {
                                                localStorage.removeItem("user");     // ✅ सही key remove
                                                setUser(null);                       // ✅ UI reset
                                                setIsUserOpen(false);                // ✅ dropdown बंद
                                                navigate("/home");                   // ✅ Home पर redirect
                                            }}
                                        >
                                            <i className="fa-solid fa-right-from-bracket my-2"></i> Logout
                                        </Link>

                                    </div>
                                </div>
                            )}
                        </div>

                    </div>


                ) : (
                    <>
                        <a className="fs-6"
                            style={{ color: "white" }}
                            href="/login"
                            data-bs-toggle="modal"
                            data-bs-target="#loginSignupModal"
                            data-bs-target-sub="#login"
                        >
                            Login
                        </a>
                        <span className="fs-6" >/</span>
                        <a
                            className="fs-6"
                            style={{ color: "white" }}
                            href="/login"
                            data-bs-toggle="modal"
                            data-bs-target="#loginSignupModal"
                            data-bs-target-sub="#signup"
                        >
                            Sign up
                        </a>
                    </>
                )}
            </div>




        </div>
    );
}

export default Dropdown;
