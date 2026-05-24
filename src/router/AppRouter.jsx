import { Navigate } from "react-router-dom"
import Login from "../components/auth/Login.jsx"
import Home from "../components/pages/Home.jsx"
import PostProperties from "../components/pages/PostProperties.jsx"
import AboutUs from "../components/pages/AboutUs.jsx"
import ContactUs from "../components/pages/Contact.jsx"
import Dashboard from "../components/pages/AdminDashboard.jsx"
import Properties from "../components/pages/Properties.jsx"
import PropertyDetail from "../components/common/PropertyDetail.jsx"
import MyListings from "../components/pages/MyListing.jsx"
import ViewProperty from "../components/pages/ViewProperty.jsx"
import EditProperty from "../components/pages/EditProperty.jsx"
import AdminUsers from "../components/common/AdminUsers.jsx"

export const AppRouter = [
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/create-property',
        element: <PostProperties />
    },
    {
        path: '/admin-dashboard',
        element: <Dashboard />
    },
    {
        path: '/properties',
        element: <Properties />
    },
    {
        path: '/property/:id',
        element: <PropertyDetail />
    },
    {
        path: '/my-listings',
        element: <MyListings />
    },
    {
        path: '/edit-property/:id',
        element: <EditProperty />
    },
    {
        path: '/about-us',
        element: <AboutUs />
    },
    {
        path: '/admin/users',
        element: <AdminUsers  />
    },
    {
        path: '/contact-us',
        element: <ContactUs />
    },
    {
        path: '/*',
        element: <Navigate to={'/'} />
    }

]