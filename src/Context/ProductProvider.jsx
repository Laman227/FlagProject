import React, { createContext, useEffect, useState } from 'react'
export const DataContext=createContext()
const ProductProvider = ({children}) => {
    const [data,setData]=useState([])
    useEffect(()=>{
      fetch('http://localhost:5000/countries')
      .then(res=>res.json())
      .then(p=>setData(p))
    },[])
  return (
   <>
   
     <DataContext.Provider value={data}>
          {children}
     </DataContext.Provider>
   
   </>
  )
}

export default ProductProvider