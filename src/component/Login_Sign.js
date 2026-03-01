import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

// Replace with your actual client ID
const clientId = "65332831757-ljk4vprhvr8g0nd6e3n0lrpi53d26gfq.apps.googleusercontent.com";

function Login_Sign() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupMessage, setSignupMessage] = useState({ text: "", color: "" });
  const [message, setMessage] = useState("");

  const navigate = useNavigate();


  // Fetch all users (demo)
  const fetchAllUsers = async () => {
    try {
      const res = await fetch(
        "https://laravelapi.modevcloud.com/public/api/users",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            access_token:
              "X45cdVY03ntPPziLvPD5QqNJ7t8xuVcfYBQdHiFpP6F3onaFrD6Y7hZePaWR",
            clientID: "UcnOrII2Jn",
            clientSecret: "MSIQVNBvH5",
          },
        }
      );

      const text = await res.text();
      try {
        const data = JSON.parse(text);
        console.log("All Users:", data);
      } catch {
        console.error("Not JSON:", text);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Signup
  const signup = async (e) => {
    e.preventDefault();

    // Validate mobile number
    const numberRegex = /^[0-9]{10}$/;
    if (!numberRegex.test(number)) {
      alert("Contact number must be exactly 10 digits!");
      return;
    }

    try {
      let formData = new FormData();
      formData.append("name", name);
      formData.append("mobile_no", number);
      formData.append("email", email);
      formData.append("password", password);

      let result = await fetch(
        "https://laravelapi.modevcloud.com/public/api/register",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "*/*",
          },
        }
      );

      result = await result.json();
      console.log("Signup Response:", result);

      if (result.status === 200) {
        alert("Signup successful!");

        // Save user in localStorage
        const userData = {
          name: result.data?.name || name,
          email: result.data?.email || email,
          mobile_no: result.data?.mobile_no || number,
          profilePic: result.data?.profilePic || "assets/images/avatar/1.png",
        };
        localStorage.setItem("user", JSON.stringify(userData));
        window.dispatchEvent(new Event("storage"));

        // Clear form
        setName("");
        setEmail("");
        setNumber("");
        setPassword("");

        // Close modal
        closeAllModals();

        navigate("/Dashboard");
      } else {
        alert(result.message || "Signup failed");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup failed");
    }
  };

  // Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const loginData = { email: loginEmail, password: loginPassword };

    try {
      const response = await fetch(
        "https://laravelapi.modevcloud.com/public/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "client_id": "zf2oM9xqGQ",
            "client_secret": "wtvdyfGKMx",
          },
          body: JSON.stringify(loginData),
        }
      );

      const result = await response.json();
      console.log("Login Response:", result);

//       localStorage.setItem("user", JSON.stringify({
//   ...result.user_data,
//   access_token: result.access_token,
//   client_id: "p1RDbsKaCs",
//   client_secret: "OVfw9jdyb1"
// }));


      if (result.status === 200) {
        alert("Login Successful!");

        // Save user in localStorage
        const userData = {
          id: result.user_data.id,
          name: result.user_data.name || "User",
          email: result.user_data.email || loginEmail,
     mobile_no: result.user_data.mobile_no || result.user_data.phone || "",

          profilePic: result.user_data.profilePic || "assets/images/avatar/1.png",
          access_token: result.access_token, // save access token if returned
        };
        localStorage.setItem("user", JSON.stringify(userData));
        window.dispatchEvent(new Event("storage"));

        // Clear form
        setLoginEmail("");
        setLoginPassword("");
        setLoginId("");

        // Close modal
        closeAllModals();

        navigate("/Dashboard");
      } else {
        setMessage(result.message || "Invalid user");
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Something went wrong");
    }
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal.show").forEach((modal) => {
      modal.classList.remove("show");
      modal.style.display = "none";
    });
    document.body.classList.remove("modal-open");
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => backdrop.remove());
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div
        className="loginSignupModal modal fade"
        id="loginSignupModal"
        tabIndex="-1"
        role="dialog"
        aria-labelledby="loginSignupModal"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <ul className="loginSignupNav nav" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <a
                    className="nav-link active"
                    id="login-tab"
                    data-bs-toggle="tab"
                    href="#login"
                    role="tab"
                    aria-controls="login"
                    aria-selected="true"
                  >
                    Login
                  </a>
                </li>
                <li className="nav-item" role="presentation">
                  <a
                    className="nav-link"
                    id="signup-tab"
                    data-bs-toggle="tab"
                    href="#signup"
                    role="tab"
                    aria-controls="signup"
                    aria-selected="false"
                  >
                    Sign up
                  </a>
                </li>
              </ul>

              <button
                type="button"
                style={{ color: "black" }}
                className="close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">× </span>
              </button>
            </div>

            <div className="modal-body">
              <div className="tab-content" id="myTabContent">
                {/* Login Tab */}
                <div
                  className="tab-pane fade show active"
                  id="login"
                  role="tabpanel"
                  aria-labelledby="login-tab"
                >
                  <form onSubmit={handleSubmit}>
                    <div className="row mb-n3">
                      <div className="col-12 mb-3">
                        <input
                          type="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="Email"
                        />
                        <input
                          type="hidden"
                          value={loginId}
                          onChange={(e) => setLoginId(e.target.value)}
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <input
                          type="password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Password"
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <button
                          type="submit"
                          className="btn w-100"
                          style={{ backgroundColor: "#007BFF", color: "white" }}
                        >
                          Login
                        </button>
                      </div>
                    </div>

                    <div className="row mt-4">
                      <div className="col text-center">
                        <p className="text-muted">Or Login With</p>
                        <div className="google-login mt-3 text-center">
                          <GoogleLogin
                            onSuccess={(credentialResponse) => {
                              const decoded = jwtDecode(
                                credentialResponse.credential
                              );
                              console.log("Google User Info:", decoded);

                              const userData = {
                                name: decoded.name,
                                email: decoded.email,
                                mobile_no: decoded.number, // placeholder
                                profilePic: decoded.picture,
                              };


                              localStorage.setItem(
                                "user",
                                JSON.stringify(userData)
                              );

                              // ✅ Close modal manually
                              document.querySelectorAll(".modal.show").forEach((modal) => {
                                modal.classList.remove("show");
                                modal.style.display = "none";
                                document.body.classList.remove("modal-open");
                                document
                                  .querySelectorAll(".modal-backdrop")
                                  .forEach((backdrop) => backdrop.remove());
                              });





                              window.dispatchEvent(new Event("storage"));
                              navigate("/Dashboard");
                            }}
                            onError={() => {
                              alert("Google login failed");
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row mt-4">
                      <div className="col text-center">

                        <div className="login-reg-social">


                          <a target="_blank" rel="noopener" href="https://www.facebook.com/" className="fa fa-facebook"></a>
                          <a target="_blank" rel="noopener" href="https://www.twitter.com/" className="fa fa-twitter"></a>
                          <a href="#"><i className="fa fa-pinterest"></i></a>
                          <a target="_blank" rel="noopener" href="https://www.linkedin.com/" className="fa fa-linkedin"></a>
                        </div>
                      </div>
                    </div>


                  </form>





                </div>

                {/* Signup Tab */}
                <div
                  className="tab-pane fade"
                  id="signup"
                  role="tabpanel"
                  aria-labelledby="signup-tab"
                >
                  <form onSubmit={signup}>
                    <div className="row mb-n3">
                      <div className="col-12 mb-3">
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <input
                          type="email"
                          placeholder="Your Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <input
                          type="text"
                          placeholder="Contact Number"
                          value={number}
                          onChange={(e) => setNumber(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <input
                          type="password"
                          placeholder="Choose a Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 mb-3">
                        <input
                          className="btn w-100"
                          style={{ backgroundColor: "#007BFF", color: "white" }}
                          type="submit"
                          value="Sign Up"
                        />
                      </div>
                    </div>

                    <div className="row mt-4">
                      <div className="col text-center">
                        <p className="text-muted">Or Register With</p>
                        <div className="login-reg-social">


                          <a
                            target="_blank"
                            rel="noopener"
                            href="https://www.facebook.com/"
                            className="fa fa-facebook"
                          ></a>
                          <a
                            target="_blank"
                            rel="noopener"
                            href="https://www.twitter.com/"
                            className="fa fa-twitter"
                          ></a>
                          <a href="#">
                            <i className="fa fa-pinterest"></i>
                          </a>
                          <a
                            target="_blank"
                            rel="noopener"
                            href="https://www.linkedin.com/"
                            className="fa fa-linkedin"
                          ></a>
                        </div>
                      </div>
                    </div>



                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}

export default Login_Sign;