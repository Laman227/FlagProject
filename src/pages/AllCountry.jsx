import React, { useContext, useState } from 'react'
import { DataContext } from '../Context/ProductProvider'
import Card from '../component/Card'

const AllCountry = () => {
  const allCountry=useContext(DataContext)
 
  return (
    <>
    
     <div className='flex gap-6 flex-wrap mx-auto  max-w-7xl'>
     {
        allCountry && allCountry.length>0? allCountry.map((flag,index)=>{
        return <Card key={index} flag={flag} />
      }) : <h2 className='text-center text-4xl'>Loading...</h2>
     }
   </div>
    
    </>
  )
}

export default AllCountry