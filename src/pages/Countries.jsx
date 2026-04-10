import React, { useContext } from 'react'
import Card from '../component/Card'
import { DataContext } from '../Context/ProductProvider'

const Countries = ({city}) => {
  const countries=useContext(DataContext)
  return (
    <>
    
      <div className='flex gap-6 flex-wrap mx-auto  max-w-7xl'>
     {
      countries && countries.length > 0? countries.filter(item=>item.region==city).map(flag=>{
        return <Card flag={flag} />
      }) : <h2 className='text-center text-4xl'>Loading...</h2>
     }
   </div>
    
    </>
  )
}

export default Countries