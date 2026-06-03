import { useState, useRef, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { Heart, ChevronDown, LogOut, User, LayoutDashboard, Menu, X } from "lucide-react"
import { userLogout } from "../../redux/slices/authSlice.js"
import AuthModal from "../auth/PopUp.jsx"

function getInitials(name) {
    if (typeof name !== "string") return ""
    return name.split(" ").slice(0, 2).map(w => w[0]?.toUpperCase() || "").join("")
}

function UserDropdown({ user, onClose }) {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(userLogout())
        onClose()
        navigate("/")
    }

    const menus = [
        { icon: LayoutDashboard, label: "My Listings", to: "/my-listings" }]

    return (
        <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.10)] overflow-hidden z-50">
            <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900 truncate">{user?.userName || "User"}</p>
                <p className="text-xs text-gray-400 truncate mt-0.5">{user?.userEmail}</p>
            </div>
            <div className="py-1">
                {menus.map(({ icon: Icon, label, to }) => (
                    <button key={to} onClick={() => { navigate(to); onClose() }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <Icon size={15} strokeWidth={1.75} className="text-gray-400" />
                        {label}
                    </button>
                ))}
            </div>
            <div className="border-t border-gray-100 py-1">
                <button onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                    <LogOut size={15} strokeWidth={1.75} />
                    Log Out
                </button>
            </div>
        </div>
    )
}

function Navbar() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { user, isAuthenticated } = useSelector(s => s.auth)

    const [modalOpen, setModalOpen] = useState(false)
    const [modalTab, setModalTab] = useState("login")
    const [menuOpen, setMenuOpen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const menuRef = useRef(null)

    useEffect(() => {
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
        }
        document.addEventListener("click", handler)
        return () => document.removeEventListener("click", handler)
    }, [])

    const openModal = (tab) => { setModalTab(tab); setModalOpen(true) }

    const scrollTo = (id) => {
        setMobileOpen(false)
        if (window.location.pathname !== "/") {
            navigate("/")
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 150)
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
        }
    }

    const linkCls = "relative hover:text-blue-600 transition duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"

    const isAdmin = isAuthenticated && user?.role === "admin"

    return (
        <>
            <div className="navbar bg-white shadow-sm px-6 md:px-8 py-2 relative z-40">

                {/* logo */}
                <div className="flex-1">
                    <Link to="/" className="text-xl md:text-2xl font-bold text-blue-600 tracking-wide">
                        Estate Management
                    </Link>
                </div>

                {/* desktop nav */}
                <div className="flex-1 justify-center hidden md:flex">
                    <ul className="flex items-center gap-8 text-[15px] font-medium text-gray-700">
                        {isAdmin && (
                            <li>
                                <Link to="/admin-dashboard" className={linkCls}>Dashboard</Link>
                            </li>
                        )}
                        <li><Link to="/" className={linkCls}>Home</Link></li>
                        <li><button onClick={() => scrollTo("about")} className={linkCls}>About Us</button></li>
                        <li><button onClick={() => scrollTo("contact")} className={linkCls}>Contact</button></li>
                    </ul>
                </div>

                {/* desktop right */}
                <div className="flex-1 justify-end items-center gap-4 hidden md:flex">
                    {isAuthenticated ? (
                        <div className="relative" ref={menuRef}>
                            <button onClick={() => setMenuOpen(v => !v)}
                                className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-[12px] font-bold shadow-sm">
                                    {getInitials(user?.userName)}
                                </div>
                                <span className="text-sm font-medium text-gray-700 max-w-[80px] truncate">
                                    {user?.userName?.split(" ")[0]}
                                </span>
                                <ChevronDown size={13} strokeWidth={2.5}
                                    className={`text-gray-400 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`} />
                            </button>
                            {menuOpen && <UserDropdown user={user} onClose={() => setMenuOpen(false)} />}
                        </div>
                    ) : (
                        <>
                            <button onClick={() => openModal("login")}
                                className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-600 hover:text-white transition-all duration-300">
                                Login
                            </button>
                            <button onClick={() => openModal("register")}
                                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300">
                                Sign Up
                            </button>
                        </>
                    )}
                </div>

                {/* mobile hamburger */}
                <button onClick={() => setMobileOpen(v => !v)}
                    className="md:hidden ml-auto text-gray-600 hover:text-gray-900 transition-colors">
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* mobile menu */}
            {mobileOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 space-y-3 z-30 shadow-sm">
                    {isAdmin && (
                        <Link to="/admin-dashboard" onClick={() => setMobileOpen(false)}
                            className="block text-sm font-medium text-gray-700 hover:text-blue-600 py-2">
                            Dashboard
                        </Link>
                    )}
                    <Link to="/" onClick={() => setMobileOpen(false)}
                        className="block text-sm font-medium text-gray-700 hover:text-blue-600 py-2">
                        Home
                    </Link>
                    <button onClick={() => scrollTo("about")}
                        className="block w-full text-left text-sm font-medium text-gray-700 hover:text-blue-600 py-2">
                        About Us
                    </button>
                    <button onClick={() => scrollTo("contact")}
                        className="block w-full text-left text-sm font-medium text-gray-700 hover:text-blue-600 py-2">
                        Contact
                    </button>

                    <div className="pt-2 border-t border-gray-100">
                        {isAuthenticated ? (
                            <div className="space-y-1">
                                <div className="flex items-center gap-3 py-2">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-[12px] font-bold">
                                        {getInitials(user?.userName)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">{user?.userName}</p>
                                        <p className="text-xs text-gray-400">{user?.userEmail}</p>
                                    </div>
                                </div>
                                <button onClick={() => { navigate("/my-listings"); setMobileOpen(false) }}
                                    className="block w-full text-left text-sm text-gray-700 hover:text-blue-600 py-2">
                                    My Listings
                                </button>
                                <button onClick={() => { dispatch(userLogout()); setMobileOpen(false); navigate("/") }}
                                    className="block w-full text-left text-sm text-red-500 hover:text-red-700 py-2">
                                    Log Out
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-3 pt-1">
                                <button onClick={() => { openModal("login"); setMobileOpen(false) }}
                                    className="flex-1 py-2 rounded-lg border border-blue-600 text-blue-600 text-sm font-medium hover:bg-blue-600 hover:text-white transition-all">
                                    Login
                                </button>
                                <button onClick={() => { openModal("register"); setMobileOpen(false) }}
                                    className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-all">
                                    Sign Up
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <AuthModal isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultTab={modalTab} />
        </>
    )
}

export default Navbar