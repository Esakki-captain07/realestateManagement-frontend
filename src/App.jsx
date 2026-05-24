import React from 'react'
import Navbar from "../src/components/common/Navbar.jsx";
import { AppRouter } from './router/AppRouter.jsx'
import { useRoutes } from 'react-router-dom'
import Footer from './components/common/Footer.jsx';

function App() {
  const router = useRoutes(AppRouter)
  
  return (
    <>
      <Navbar />   
      {router} 
      <Footer />     
    </>
  )
}

export default App
