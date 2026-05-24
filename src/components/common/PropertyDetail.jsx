import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { useSelector } from "react-redux"
import {
    MapPin, Phone, MessageSquare,
    Calendar, ChevronRight, ShieldCheck,
    Car, Dumbbell, Waves, Trees, Wifi,
    Clock, Eye, Building2
} from "lucide-react"
import api from "../../service/api.js"
import EnquiryModal from "./Enquirymodal.jsx"

const FACILITY_ICONS = {
    Parking:  Car,
    Gym:      Dumbbell,
    Pool:     Waves,
    Security: ShieldCheck,
    Garden:   Trees,
    "Wi-Fi":  Wifi,
}

function formatPrice(price) {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
    if (price >= 100000)   return `₹${(price / 100000).toFixed(1)} L`
    return `₹${price?.toLocaleString()}/mo`
}

function getInitials(name = "") {
    return name.split(" ").slice(0, 2).map(w => w[0]?.toUpperCase() ?? "").join("")
}

function isRecent(createdAt) {
    return Date.now() - new Date(createdAt).getTime() < 7 * 24 * 60 * 60 * 1000
}

function getImageUrl(img) {
    if (!img) return "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
    return img.startsWith("http") ? img : `http://localhost:5000${img}`
}

function Gallery({ images, title }) {
    const [active, setActive] = useState(0)
    const all = images?.length > 0 ? images : []

    return (
        <div>
            <div className="rounded-2xl overflow-hidden bg-gray-100">
                <img
                    src={all.length > 0 ? getImageUrl(all[active]) : getImageUrl(null)}
                    alt={title}
                    className="w-full h-[240px] sm:h-[320px] object-cover"
                />
            </div>
            {all.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-2">
                    {all.slice(0, 4).map((img, i) => (
                        <img
                            key={i}
                            src={getImageUrl(img)}
                            alt=""
                            onClick={() => setActive(i)}
                            className={`w-full h-16 sm:h-20 object-cover rounded-xl cursor-pointer transition-opacity
                                ${active === i ? "opacity-100 ring-2 ring-blue-600" : "opacity-60 hover:opacity-100"}`}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

function PropertyDetail() {
    const { id }   = useParams()
    const { user } = useSelector(s => s.auth)

    const [property,    setProperty]    = useState(null)
    const [loading,     setLoading]     = useState(true)
    const [error,       setError]       = useState("")
    const [enquiryOpen, setEnquiryOpen] = useState(false)

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get(`/properties/view_properties/${id}`)
                setProperty(data.property)
            } catch (err) {
                console.error("Failed to load property:", err)
                setError("Property not found.")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [id])

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
    )

    if (error || !property) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400 text-sm">
            {error || "Property not found"}
        </div>
    )

    const seller     = property.postedBy
    const postedDate = new Date(property.createdAt).toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric"
    })
    const pricePerSqft = property.area
        ? Math.round(property.price / property.area)
        : null

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-5 flex-wrap">
                    <Link to="/" className="hover:text-gray-700 transition-colors">Home</Link>
                    <ChevronRight size={14} />
                    <Link to="/properties" className="hover:text-gray-700 transition-colors">Properties</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-700 truncate max-w-[180px] sm:max-w-xs">{property.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left — main content */}
                    <div className="lg:col-span-2 space-y-5">

                        <Gallery images={property.images} title={property.title} />

                        {/* Title + price */}
                        <div>
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                                <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize
                                    ${property.propertyMethod === "rent" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                                    {property.propertyMethod}
                                </span>
                                <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
                                    {property.propertyType}
                                </span>
                                {isRecent(property.createdAt) && (
                                    <span className="flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-blue-600 text-white">
                                        <Clock size={10} /> New
                                    </span>
                                )}
                            </div>

                            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
                                {property.title}
                            </h1>

                            <div className="flex items-center gap-1.5 mt-2 text-gray-500">
                                <MapPin size={13} className="flex-shrink-0" />
                                <span className="text-sm">
                                    {property.location?.address}, {property.location?.city}, {property.location?.state}
                                </span>
                            </div>

                            <div className="mt-3">
                                <p className="text-2xl sm:text-3xl font-bold text-blue-600">
                                    {formatPrice(property.price)}
                                </p>
                                {pricePerSqft && (
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        ≈ ₹{pricePerSqft.toLocaleString()}/sqft
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Meta strip */}
                        <div className="bg-white rounded-2xl border border-gray-100 px-4 sm:px-6 py-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
                            {[
                                { icon: Building2, label: "Type",   value: property.propertyType   },
                                { icon: MapPin,    label: "City",   value: property.location?.city },
                                { icon: Calendar,  label: "Posted", value: postedDate              },
                                ...(property.area  ? [{ icon: Eye,       label: "Area",  value: `${property.area} sqft` }] : []),
                                ...(property.floor ? [{ icon: Building2, label: "Floor", value: property.floor          }] : []),
                            ].map(({ icon: Icon, label, value }) => (
                                <div key={label} className="flex flex-col items-center text-center gap-1">
                                    <Icon size={16} className="text-gray-400" strokeWidth={1.75} />
                                    <span className="text-[10px] text-gray-400">{label}</span>
                                    <span className="text-xs font-medium text-gray-800 capitalize">{value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-3">Description</h2>
                            <p className="text-sm text-gray-500 leading-7">{property.description}</p>
                        </div>

                        {/* Amenities */}
                        {property.facilities?.length > 0 && (
                            <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
                                <h2 className="text-sm font-semibold text-gray-900 mb-4">Amenities</h2>
                                <div className="flex flex-wrap gap-2 sm:gap-3">
                                    {property.facilities.map(f => {
                                        const Icon = FACILITY_ICONS[f]
                                        return (
                                            <div key={f} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600">
                                                {Icon && <Icon size={14} strokeWidth={1.75} />}
                                                {f}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Property details table */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-4">Property Details</h2>
                            <div className="space-y-2">
                                {[
                                    ["Property ID", property._id?.slice(-8).toUpperCase()],
                                    ["Type",        property.propertyType],
                                    ["Listed for",  property.propertyMethod],
                                    ["Posted on",   postedDate],
                                ].map(([label, value]) => (
                                    <div key={label} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                                        <span className="text-sm text-gray-400">{label}</span>
                                        <span className="text-sm font-medium text-gray-800 capitalize">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right — seller card */}
                    <div>
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:sticky lg:top-24 space-y-5">

                            {/* Seller info */}
                            <div>
                                <h2 className="text-sm font-semibold text-gray-900 mb-3">Posted by</h2>
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                                        {getInitials(seller?.userName || "Seller")}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {seller?.userName || "Property Owner"}
                                        </p>
                                        {seller?.companyName && (
                                            <p className="text-xs text-gray-400">{seller.companyName}</p>
                                        )}
                                        <div className="flex items-center gap-1 mt-0.5">
                                            <ShieldCheck size={11} className="text-green-600" />
                                            <span className="text-xs text-green-600 font-medium">Verified seller</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-gray-100" />

                            {/* Price summary */}
                            <div>
                                <h2 className="text-sm font-semibold text-gray-900 mb-3">Price Summary</h2>
                                <div className="space-y-2">
                                    {[
                                        ["Base price",          formatPrice(property.price)],
                                        ["Registration (est.)", formatPrice(Math.round(property.price * 0.05))],
                                        ["Stamp duty (est.)",   formatPrice(Math.round(property.price * 0.06))],
                                    ].map(([label, val]) => (
                                        <div key={label} className="flex justify-between text-sm">
                                            <span className="text-gray-400">{label}</span>
                                            <span className="font-medium">{val}</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between text-sm pt-2 border-t border-gray-100">
                                        <span className="font-semibold">Total (est.)</span>
                                        <span className="font-semibold text-blue-600">
                                            {formatPrice(Math.round(property.price * 1.11))}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px bg-gray-100" />

                            {/* Action buttons */}
                            <div className="space-y-2.5">
                                <button
                                    onClick={() => setEnquiryOpen(true)}
                                    className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-all"
                                >
                                    <MessageSquare size={15} /> Send Enquiry
                                </button>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

            {enquiryOpen && (
                <EnquiryModal
                    property={property}
                    onClose={() => setEnquiryOpen(false)}
                />
            )}

        </div>
    )
}

export default PropertyDetail