

import { Link } from "react-router-dom"

function Footer() {

    return (

        <footer className="
            bg-black
            text-white
            mt-20
            border-t border-gray-800
        ">

            {/* TOP */}

            <div className="
                max-w-7xl
                mx-auto
                px-6
                py-16
                grid
                md:grid-cols-2
                lg:grid-cols-4
                gap-10
            ">

                {/* BRAND */}

                <div>

                    <h2 className="
                        text-3xl
                        font-bold
                        text-blue-500
                        mb-4
                    ">
                        Estate Management
                    </h2>

                    <p className="
                        text-gray-400
                        leading-7
                        text-sm
                    ">
                        Discover premium properties,
                        trusted sellers, and smart
                        real-estate solutions for
                        buying, renting, and investing.
                    </p>

                    {/* social */}

                    <div className="
                        flex items-center gap-4
                        mt-6
                    ">

                        {
                            [
            
                            ].map((Icon, index) => (

                                <button
                                    key={index}
                                    className="
                                        w-10 h-10
                                        rounded-xl
                                        bg-gray-900
                                        border border-gray-800
                                        flex items-center
                                        justify-center
                                        hover:bg-blue-600
                                        transition-all duration-300
                                    "
                                >

                                    <Icon size={18} />

                                </button>

                            ))
                        }

                    </div>

                </div>

                {/* QUICK LINKS */}

                <div>

                    <h3 className="
                        text-lg
                        font-semibold
                        mb-5
                    ">
                        Quick Links
                    </h3>

                    <div className="
                        flex flex-col gap-3
                        text-sm
                    ">

                        <Link
                            to="/"
                            className="
                                text-gray-400
                                hover:text-blue-400
                                transition-all
                            "
                        >
                            Home
                        </Link>

                        <Link
                            to="/properties"
                            className="
                                text-gray-400
                                hover:text-blue-400
                                transition-all
                            "
                        >
                            Browse Properties
                        </Link>

                        <Link
                            to="/create-property"
                            className="
                                text-gray-400
                                hover:text-blue-400
                                transition-all
                            "
                        >
                            Post Property
                        </Link>

                        <Link
                            to="/about-us"
                            className="
                                text-gray-400
                                hover:text-blue-400
                                transition-all
                            "
                        >
                            About Us
                        </Link>

                        <Link
                            to="/contact-us"
                            className="
                                text-gray-400
                                hover:text-blue-400
                                transition-all
                            "
                        >
                            Contact
                        </Link>

                    </div>

                </div>

                {/* PROPERTY TYPES */}

                <div>

                    <h3 className="
                        text-lg
                        font-semibold
                        mb-5
                    ">
                        Property Types
                    </h3>

                    <div className="
                        flex flex-col gap-3
                        text-sm
                    ">

                        {
                            [
                                "Apartments",
                                "Independent Houses",
                                "Luxury Villas",
                                "Commercial Spaces",
                                "Plots & Lands"
                            ].map((item, index) => (

                                <p
                                    key={index}
                                    className="
                                        text-gray-400
                                        hover:text-blue-400
                                        cursor-pointer
                                        transition-all
                                    "
                                >
                                    {item}
                                </p>

                            ))
                        }

                    </div>

                </div>

                {/* CONTACT */}

                <div>

                    <h3 className="
                        text-lg
                        font-semibold
                        mb-5
                    ">
                        Contact Info
                    </h3>

                    <div className="
                        flex flex-col gap-5
                        text-sm
                    ">

                        <div className="
                            flex gap-3
                        ">

                            <p className="
                                text-gray-400
                                leading-6
                            ">
                                Chennai, Tamil Nadu,
                                India
                            </p>

                        </div>

                        <div className="
                            flex gap-3
                        ">


                            <p className="
                                text-gray-400
                            ">
                                +91 9876543210
                            </p>

                        </div>

                        <div className="
                            flex gap-3
                        ">


                            <p className="
                                text-gray-400
                            ">
                                support@estatehub.com
                            </p>

                        </div>

                    </div>

                </div>

            </div>

            {/* BOTTOM */}

            <div className="
                border-t border-gray-800
            ">

                <div className="
                    max-w-7xl
                    mx-auto
                    px-6
                    py-5
                    flex
                    flex-col md:flex-row
                    items-center
                    justify-between
                    gap-4
                ">

                    <p className="
                        text-sm
                        text-gray-500
                    ">
                        © 2026 Estate Management.
                        All rights reserved.
                    </p>

                    <div className="
                        flex items-center gap-6
                        text-sm text-gray-500
                    ">

                        <button className="
                            hover:text-blue-400
                            transition-all
                        ">
                            Privacy Policy
                        </button>

                        <button className="
                            hover:text-blue-400
                            transition-all
                        ">
                            Terms & Conditions
                        </button>

                    </div>

                </div>

            </div>

        </footer>
    )
}

export default Footer