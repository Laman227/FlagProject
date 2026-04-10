import React, { useEffect } from 'react'
import CountUp from 'react-countup';
import { Link } from 'react-router-dom';
import AOS from "aos";
import "aos/dist/aos.css";
const Card = ({flag}) => {
 
   useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <>
    
  <Link to={`/${flag.cca3}`}>
    <div data-aos="fade-up" className='w-[300px] h-[250px] border rounded p-5'>
    <img className='w-full h-[150px] object-contain border' src={flag.flags.png} alt={flag.flags.alt} />
        <p className='text-2xl text-center truncate'>{flag.name.common}</p>
       <p className='text-center'>Population:<CountUp end={flag.population}   duration={2.75} /></p>
    </div>
  </Link>
    
    </>
  )
}

export default Card