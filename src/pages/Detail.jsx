import React, { useContext, useEffect } from 'react'
import { DataContext } from '../Context/ProductProvider'
import { Link, useParams } from 'react-router-dom'
import { FaMapMarkedAlt } from "react-icons/fa";
import NotFound from './NotFound';
const Detail = () => { 
    const detail=useContext(DataContext)
    const {flag}=useParams()

     const country = detail?.find((item) => item.cca3 === flag);
     if (!country) {
    return <NotFound />;
  }
  return (
    <>
   
     <div className='text-center border py-5 flex flex-column items-center justify-center'>
              <div  className='w-full '>
                <img className='border mx-auto' src={country.flags.png} alt={country.flags.alt} />
        <p className='text-3xl'>{country.name.common}</p>
        <p className='py-3'>{country.unMember?'member':'unmember'}</p>
        <p>Population: {country.population}</p>
           <a className=' inline-flex mx-auto text-2xl py-2' href={country.maps.googleMaps}><FaMapMarkedAlt  /></a>
           <div className='flex gap-3 justify-center'>
            {
               country.borders && country.borders.length>0? country.borders.map(border=>{
                    return <Link to={`/${border}`}><button className='cursor-pointer'>{border}</button></Link>
                }) : <p>No borders</p>
            }
           </div>
            </div>
     </div>
    
    </>
  )
}

export default Detail