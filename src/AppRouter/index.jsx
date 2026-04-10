import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../Layout'
import AllCountry from '../pages/AllCountry'
import Detail from '../pages/Detail'
import NotFound from '../pages/NotFound'
import { DataContext } from '../Context/ProductProvider'
import Countries from '../pages/Countries'

const AppRouter = () => {
  const pages=useContext(DataContext)
   const country= [...new Set(pages.map(item => item.region))]
  return (
    <>
    <Routes>
     <Route path='/' element={<Layout />}>
     <Route index element={<AllCountry />} />
     <Route path='/:flag' element={<Detail />} />
      {
        country.map(city=>{
          return <Route path={city} element={<Countries city={city} />} />
        })
      }
       <Route path='*' element={<NotFound />} />
     </Route>
   </Routes>
    
    
    </>
  )
}

export default AppRouter