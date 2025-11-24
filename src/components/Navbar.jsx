import React from "react";
import Logo from "../assets/PizzaLogo.png";
import {Link} from 'react-router-dom';
import '../styles/Navbar.css';
const Navbar = () => {
  return (
    <div className="navbar">
     <div className="leftside">
        <img src={Logo}></img>
     </div>
     <div className="rightside">
        <Link to={"/"}>Home</Link>
          <Link to={"/menu"}>Menu</Link>
            <Link to={"/about"}>About</Link>
              <Link to={"/contact"}>Contact</Link>
     
     </div>
    </div>
  );
};

export default Navbar;