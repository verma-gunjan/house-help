import React from "react";
import { Link } from "react-router-dom";
const Navbar = () =>{
  return(
    <nav className="navbar bg-light px-3">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h3 className="m-0">House Help</h3>
        <ul className="d-flex list-unstyled m-0 gap-4">
          <li>
            <Link to={"/"}>Home</Link></li>
          <li>
            <Link to={"/shop"}>Shop</Link>
          </li>
          <li>
            <Link to={"inhousehelp"} >In House Help</Link>
          </li>
          <li>
            <Link to={"/about"}>About Us</Link>
          </li>
          <li>LogIn</li>
          <li>Profile</li>
        </ul>
      </div>
    </nav>
  )
}
export default Navbar;