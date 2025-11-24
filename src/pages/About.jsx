import { memo } from 'react';
import Multiplepizzas from "../assets/Multiplepizzas.jpeg";
import '../styles/About.css';

const About = () => {
  return (
    <div className='about'>
        <div className='abouttop' style={{backgroundImage:`url(${ Multiplepizzas})`}}></div>
        <div className='aboutbottom'>

            <h1>ABOUT US</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam veniam veritatis debitis, voluptate eos similique omnis dolorem! Harum porro repudiandae exercitationem vel, minima dolores? Voluptatem amet a saepe nemo consequatur?</p>
        </div>
   
    </div>
  );
};

export default About;