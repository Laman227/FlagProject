import React, { useContext } from 'react'
import { DataContext } from '../Context/ProductProvider'
import {Link} from 'react-router-dom'
const Navbar = () => {
  const butons=useContext(DataContext)
  const country= [...new Set(butons.map(item => item.region))]

  return (
    <>
    <h1 className='text-center text-green-700 text-4xl font-medium mt-4'>Country App</h1>
    
    <div className='flex justify-center flex-wrap gap-1 md:gap-10 py-10'>
      {
        country.map((item,index)=>{
          return <div>
            <button key={index} className='cursor-pointer border rounded-2xl p-1 md:p-4  transition-all duration-150 active:shadow-[0_0_15px_#3b82f6]'><Link to={`/${item.toLowerCase()}`}>{item}</Link> </button>
    
          </div>
        })
      }
    </div>
      
    </>
  )
}

export default Navbar