import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from "./components/common/Navbar.jsx";
import { AppRouter } from './router/AppRouter.jsx'
import { useRoutes, useLocation } from 'react-router-dom'
import Footer from './components/common/Footer.jsx';
import api from './service/api.js';
import { setUser, userLogout } from './redux/slices/authSlice.js';

function App() {
  const router = useRoutes(AppRouter)
  const dispatch = useDispatch()
  const location = useLocation()
  const { token, user } = useSelector(s => s.auth)
  const [loading, setLoading] = useState(!!token && !user)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const fetchUser = async () => {
      if (token && !user) {
        try {
          const { data } = await api.get("/users/user_data")
          dispatch(setUser({ user: data.user, token }))
        } catch (err) {
          console.error("Failed to restore user session:", err)
          dispatch(userLogout())
        } finally {
          setLoading(false)
        }
      }
    }
    fetchUser()
  }, [token, user, dispatch])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
      <Navbar />   
      {router} 
      <Footer />     
    </>
  )
}

export default App

