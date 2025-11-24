import { memo } from 'react';
import {Link} from "react-router-dom"
import BannerImage from "../assets/pizza.jpeg";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className='home' style={{backgroundImage:`url(${BannerImage})`,height:"60vh"}}>
    <div className='headerContainer' >
    <h1>pedros pizzeria</h1>
    <p>PIZZA TO FIT ANY TASTE</p>
  <Link to={"/menu"}>
    <button>ORDERNOW</button>
  </Link>
    </div>
    </div>
  );
};

export default memo(Home);