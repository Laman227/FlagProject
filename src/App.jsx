import {BrowserRouter} from 'react-router-dom'
import './App.css'
import ProductProvider from './Context/ProductProvider'
import AppRouter from './AppRouter'


function App() {


  return (
    <>
     <ProductProvider>
   
      <AppRouter />

     </ProductProvider>
     
    </>
  )
}

export default App
