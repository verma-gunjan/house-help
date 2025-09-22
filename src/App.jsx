import React from "react";
import Home from "./component/Home";
import Navbar from "./shared_components/Navbar";
import { Outlet } from "react-router-dom";
function App() {

  return (
    <>
      <Navbar/>
      <Outlet/>
    </>
  )
}

export default App;
