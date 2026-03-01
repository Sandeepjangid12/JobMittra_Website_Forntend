// component/layout/MainLayout.js

import React from "react";

import Slider from "./Slider";
import Search_job from "./Search_job";
import Job_start from "./Job_start";
import Funfact from "./Funfact";
import Company_Featured from "./Company_Featured";

import Blog from "./Blog";


function Home_1({ children }) {
  return (
    <>
    
   




      <Slider />
      <Search_job />
      <Job_start />
      <Funfact />
      <Company_Featured />
      {/* <Testimonial /> */}
      <Blog />

    </>


  )
}

export default Home_1
