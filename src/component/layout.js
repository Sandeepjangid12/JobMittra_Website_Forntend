// src/component/Layout.js
import React from "react";

import { Outlet } from "react-router-dom";

import Footer from "./Footer";
import Header from "./Header";

function Layout() {
  return (
    <>
    <Header/>
      <Outlet />   {/* Yaha page ka content load hoga */}
     <Footer/>
    </>
  );
}

export default Layout;

