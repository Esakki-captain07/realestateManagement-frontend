import { useState } from "react"
import { Search, MapPin } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import Badges from "../common/Badges.jsx"
import PopUp from "../auth/PopUp.jsx"
import AboutUs from "./AboutUs.jsx"
import Contact from "./Contact.jsx"

function Home() {

    const navigate         = useNavigate()
    const { isAuthenticated } = useSelector(s => s.auth)

    const [searchData, setSearchData] = useState({
        location:        "",
        propertyType:    "",
        transactionType: "",
    })

    const [modalOpen, setModalOpen] = useState(false)
    const [modalTab,  setModalTab]  = useState("login")

    const openModal = (tab = "login") => {
        setModalTab(tab)
        setModalOpen(true)
    }

    const handlePostProperty = () => {
        if (isAuthenticated) navigate("/create-property")
        else openModal("login")
    }

    const handleSearch = () => {
        const params = new URLSearchParams()
        if (searchData.location)        params.set("city",           searchData.location)
        if (searchData.propertyType)    params.set("propertyType",   searchData.propertyType)
        if (searchData.transactionType) params.set("propertyMethod", searchData.transactionType)
        navigate(`/properties?${params.toString()}`)
    }

    return (
        <div>

            {/* HERO */}
            <div className="relative w-full pb-16">

                <div className="relative w-full h-[60vh] md:h-[88vh] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600"
                        alt="hero"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />

                    <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20">

                        <span className="w-fit px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-4">
                            Find Your Perfect Property
                        </span>

                        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                            Discover a place <br />
                            you'll <span className="text-blue-400">love to live</span>
                        </h1>

                        <p className="text-white/80 text-base md:text-lg mb-8">
                            Explore verified properties for sale and rent <br className="hidden md:block" />
                            across top locations.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link to="/properties">
                                <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300">
                                    Browse Properties
                                </button>
                            </Link>
                            <button
                                onClick={handlePostProperty}
                                className="px-6 py-3 rounded-lg bg-white text-gray-800 font-medium hover:bg-gray-100 transition-all duration-300"
                            >
                                Post a Property
                            </button>
                        </div>

                    </div>
                </div>

                {/* SEARCH BAR */}
                <div className="relative mt-6 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 w-[92%] max-w-5xl bg-white rounded-2xl shadow-2xl px-4 md:px-6 py-4 md:py-5 z-10 mx-auto md:mt-0">

                    {/* mobile: stacked */}
                    <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">

                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium mb-1 block">Location</label>
                            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
                                <MapPin size={15} className="text-gray-400 flex-shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Enter city, locality..."
                                    className="w-full outline-none text-sm text-gray-700"
                                    value={searchData.location}
                                    onChange={e => setSearchData(p => ({ ...p, location: e.target.value }))}
                                />
                            </div>
                        </div>

                        <div className="hidden md:block h-10 w-px bg-gray-200" />

                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium mb-1 block">Property Type</label>
                            <select
                                className="w-full outline-none text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2"
                                value={searchData.propertyType}
                                onChange={e => setSearchData(p => ({ ...p, propertyType: e.target.value }))}
                            >
                                <option value="">Select type</option>
                                <option value="apartment">Apartment</option>
                                <option value="house">House / Villa</option>
                                <option value="land">Land / Plot</option>
                                <option value="commercial">Commercial</option>
                            </select>
                        </div>

                        <div className="hidden md:block h-10 w-px bg-gray-200" />

                        <div className="flex-1">
                            <label className="text-xs text-gray-500 font-medium mb-1 block">Buy / Rent</label>
                            <select
                                className="w-full outline-none text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2"
                                value={searchData.transactionType}
                                onChange={e => setSearchData(p => ({ ...p, transactionType: e.target.value }))}
                            >
                                <option value="">Any</option>
                                <option value="rent">Rent</option>
                                <option value="sale">Sale</option>
                            </select>
                        </div>

                        <div className="hidden md:block h-10 w-px bg-gray-200" />

                        <button
                            onClick={handleSearch}
                            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 whitespace-nowrap"
                        >
                            <Search size={16} /> Search
                        </button>
                    </div>

                </div>
            </div>

            {/* TRUST BADGES */}
            <div className="mt-10">
                <Badges />
            </div>

            {/* FOOTER CTA */}
            <div className="mx-4 md:mx-20 mb-12 rounded-2xl bg-blue-50 border border-blue-100 px-6 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl flex-shrink-0">
                        <MapPin size={24} className="text-blue-600" />
                    </div>
                    <div>
                        <h3 className="text-gray-800 font-semibold text-base md:text-lg">
                            Want to sell or rent your property?
                        </h3>
                        <p className="text-gray-400 text-sm mt-1">
                            Post your property and reach thousands of buyers.
                        </p>
                    </div>
                </div>
                <button
                    onClick={handlePostProperty}
                    className="px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 whitespace-nowrap flex-shrink-0"
                >
                    Post Your Property
                </button>
            </div>

            {/* ABOUT + CONTACT */}
            <div id="about"><AboutUs /></div>
            <div id="contact"><Contact /></div>

            <PopUp isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultTab={modalTab} />

        </div>
    )
}

export default Home