import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Home_2 from "./component/Home/Home_2";
import Home_1 from "./component/Home/Home_1";
import LIst from "./component/Home/LIst";
import Single_jo from "./component/Home/Single_jo";
import Company_list from "./component/company/Company_list";
import Company_single from "./component/company/Company_single";
import Create_job from "./component/company/Create_job";
import About from "./component/page/About";
import FAQ from "./component/page/FAQ";
import Pricing from "./component/page/Pricing";
import Blog from "./component/blog/Blog";
import Sidebar_blog from "./component/blog/Sidebar_blog";
import Blog_Single from "./component/blog/Blog_Single";
import Contact from "./component/contact/Contact";
import Form_Ap from "./component/Application-form/Form_Ap";
import Login_Sign from "./component/Login_Sign"; // ✅ No {}

import Dashboard from "./component/Dashboard/Dashboard";
import Layout from "./component/layout";
import Notifications from "./component/Dashboard/Notifications";
import Messages from "./component/Dashboard/Messages";
import Dashnav from "./component/Dashboard/Dashnav";
import AppliedJobs from "./component/Dashboard/AppliedJobs";
import Profile from "./component/Account/Profile";
import Dash_footer from "./component/Dashboard/Dash_footer";
import Privacy from "./component/Account/Privacy";
import Help from "./component/Account/Help";
import Settings from "./component/Account/Settings";
import LatestJobs from "./component/Dashboard/Latestjob";
import Sidebar from "./component/Dashboard/Sidebar";
import { UserContext } from "./component/Dashboard/UserContext";
import Education from "./component/Account/section/Education";
import Experience from "./component/Account/section/Experience";
import Dropdown from "./component/Home/login/Dropdown";
import Certificate from "./component/Account/section/Certificate";
import Project from "./component/Account/section/Project";
import Prosetting from "./component/Account/section/Prosetting";




function App() {


  return (

    <Router>
      {/* <Header /> */}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/apply" element={<Header />} />
          <Route path="/apply" element={<Footer />} />
          <Route path="/apply" element={<Form_Ap />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Blog-Single" element={<Blog_Single />} />
          <Route path="/Sidebar" element={<Sidebar_blog />} />
          <Route path="/blog-t" element={<Blog />} />
          <Route path="/Pricing" element={<Pricing />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/About" element={<About />} />
          <Route path="/Create-job" element={
            <Create_job />} />
          <Route path="/Company-single" element={<Company_single />} />
          <Route path="/Company-list" element={<Company_list />} />
          <Route path="/job-single" element={<Single_jo />} />
          <Route path="/job-list" element={<LIst />} />
          <Route path="/" element={<Home_1 />} />
          <Route path="/Home" element={<Home_1 />} />
          <Route path="/Home_2" element={<Home_2 />} />
          {/* aur bhi pages yaha add kar sakte ho jaha Header/Footer chaiye */}
        </Route>
        <Route path="/Notifications" element={<Notifications />} />
        <Route path="/Message" element={<Messages />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/" element={<Dashnav />} />
        <Route path="/latestjob" element={<LatestJobs />} />
        <Route path="/AppliedJob" element={<AppliedJobs />} />
        {/* <Route path="/" element={<Dash_footer/>} /> */}
        <Route path="/" element={<UserContext />} />
        {/* <Route path="/profile" element={<Sidebar/>} /> */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
               <Route path="/" element={<Education/>} />
                  <Route path="/" element={<Experience/>} />
                  <Route path="/" element={<Dropdown/>} />
                         <Route path="/" element={<Certificate/>} />
                                  <Route path="/" element={<Prosetting/>} />

      </Routes>
      {/* <Route path="/signup" element={<Signup />} /> */}

      {/* <Dash_footer/> */}


      {/* <Apply_job/> */}
<Login_Sign/>
      {/* <Slider/>
      <Search_job/>
      <Job_start/>
      <Funfact/>
      <Company_Featured/>
      <Testimonial/>
      <Blog/> */}
      {/* <Home_1/> */}

      {/* <Footer /> */}
    </Router>
  );
}

export default App;
