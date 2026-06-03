import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useSearchParams, Link } from "react-router-dom"
import {
    MapPin, Clock, Search,
    X, SlidersHorizontal, ChevronRight,
    ChevronLeft
} from "lucide-react"
import { fetchProperties } from "../../redux/slices/propertySlice.js"

function formatPrice(price) {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
    return `₹${price?.toLocaleString()}/mo`
}

function isRecent(createdAt) {
    return Date.now() - new Date(createdAt).getTime() < 7 * 24 * 60 * 60 * 1000
}

function PropertyCard({ property, saved, onToggleSave }) {
    return (
        <div className="flex flex-col sm:flex-row gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-shadow duration-200">

            <div className="relative flex-shrink-0 w-full sm:w-44 h-48 sm:h-36">
                <img
                    src={
                        property.images?.[0]
                            ? property.images[0].startsWith("http")
                                ? property.images[0]
                                : `http://localhost:5000${property.images[0]}`
                            : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200"
                    }

                    alt={property.title}

                    className="
        w-full h-full
        object-cover
        rounded-xl
    "
                />
                {isRecent(property.createdAt) && (
                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-blue-600 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                        <Clock size={9} /> New
                    </div>
                )}
                <span className="absolute bottom-2 left-2 bg-white/90 text-xs font-semibold text-gray-700 px-2 py-0.5 rounded-full capitalize">
                    {property.propertyMethod}
                </span>
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-gray-900 truncate">{property.title}</p>
                    </div>

                    <div className="flex items-center gap-1 mt-1">
                        <MapPin size={11} className="text-gray-400" />
                        <span className="text-xs text-gray-400">
                            {property.location?.city}, {property.location?.state}
                        </span>
                    </div>

                    <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-5">
                        {property.description}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-3">
                    <p className="text-lg font-bold text-blue-600">{formatPrice(property.price)}</p>
                    <div className="flex items-center gap-2">
                        {property.facilities?.slice(0, 2).map(f => (
                            <span key={f} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">
                                {f}
                            </span>
                        ))}
                        <Link
                            to={`/property/${property._id}`}
                            className="flex items-center gap-1 px-3 h-8 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
                        >
                            View <ChevronRight size={12} />
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    )
}

function Filters({ filters, onChange, onClear }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className="sticky top-24 bg-white border border-gray-100 rounded-2xl p-5 space-y-5">

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={14} className="text-gray-700" strokeWidth={1.75} />
                    <p className="text-sm font-semibold text-gray-900">Filters</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={onClear} className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
                        Clear all
                    </button>
                    <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-xs text-blue-600 font-medium">
                        {isOpen ? "Hide" : "Show"}
                    </button>
                </div>
            </div>

            <div className={`${isOpen ? "block" : "hidden"} lg:block space-y-5`}>
                <div>
                    <p className="text-xs font-medium text-gray-500 mb-2">Property Type</p>
                    <div className="space-y-2">
                        {["apartment", "house", "land", "commercial"].map(type => (
                            <label key={type} className="flex items-center gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={filters.propertyType.includes(type)}
                                    onChange={() => {
                                        const updated = filters.propertyType.includes(type)
                                            ? filters.propertyType.filter(t => t !== type)
                                            : [...filters.propertyType, type]
                                        onChange("propertyType", updated)
                                    }}
                                    className="w-4 h-4 rounded accent-blue-600"
                                />
                                <span className="text-sm text-gray-600 capitalize">{type}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-xs font-medium text-gray-500 mb-2">Listed For</p>
                    <div className="flex gap-2">
                        {["sale", "rent", "lease"].map(method => (
                            <button
                                key={method}
                                onClick={() => onChange("propertyMethod", filters.propertyMethod === method ? "" : method)}
                                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border capitalize transition-colors
                                    ${filters.propertyMethod === method
                                        ? "bg-blue-600 text-white border-blue-600"
                                        : "text-gray-600 border-gray-200 hover:border-blue-400"
                                    }`}
                            >
                                {method}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-xs font-medium text-gray-500 mb-2">City</p>
                    <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                        <MapPin size={12} className="text-gray-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="e.g. Chennai"
                            value={filters.city}
                            onChange={e => onChange("city", e.target.value)}
                            className="w-full text-sm outline-none text-gray-700 placeholder:text-gray-400"
                        />
                        {filters.city && (
                            <button onClick={() => onChange("city", "")}>
                                <X size={12} className="text-gray-400 hover:text-gray-700" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}

const LIMIT = 10

function Properties() {

    const dispatch = useDispatch()
    const [searchParams] = useSearchParams()

    const { items, loading, pagination } = useSelector(s => s.properties)

    const [saved, setSaved] = useState([])
    const [page, setPage] = useState(1)
    const [searchCity, setSearchCity] = useState(searchParams.get("city") || "")

    const [filters, setFilters] = useState({
        propertyType: [],
        propertyMethod: searchParams.get("propertyMethod") || "",
        city: searchParams.get("city") || "",
    })

    useEffect(() => {
        dispatch(fetchProperties({
            city: filters.city || undefined,
            propertyMethod: filters.propertyMethod || undefined,
            propertyType: filters.propertyType.length ? filters.propertyType[0] : undefined,
            page,
            limit: LIMIT,
        }))
    }, [filters, page, dispatch])

    const handleFilterChange = (key, value) => {
        setFilters(p => ({ ...p, [key]: value }))
        setPage(1)
    }

    const clearFilters = () => {
        setFilters({ propertyType: [], propertyMethod: "", city: "" })
        setPage(1)
    }

    const toggleSave = (id) =>
        setSaved(p => p.includes(id) ? p.filter(s => s !== id) : [...p, id])

    const handleSearch = () => {
        setFilters(p => ({ ...p, city: searchCity }))
        setPage(1)
    }

    const [recommended, setRecommended] = useState([])

    useEffect(() => {
        dispatch(fetchProperties({ page: 1, limit: LIMIT }))
            .unwrap()
            .then(data => {
                if (recommended.length === 0) {
                    setRecommended(data.properties.slice(0, 4))
                }
            })
    }, [])

    const recent = (items || []).filter(p => isRecent(p.createdAt))
    const rest = (items || []).filter(p => !isRecent(p.createdAt))

    return (
        <div className="min-h-screen bg-[#f6f8fc]">
            <div className="max-w-7xl mx-auto px-6 py-8">

                {/* Search bar */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 flex flex-col sm:flex-row flex-wrap gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-[180px] border border-gray-200 rounded-xl px-3 py-2">
                        <Search size={14} className="text-gray-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search by city..."
                            value={searchCity}
                            onChange={e => setSearchCity(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleSearch()}
                            className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
                        />
                    </div>

                    <select
                        value={filters.propertyType[0] || ""}
                        onChange={e => handleFilterChange("propertyType", e.target.value ? [e.target.value] : [])}
                        className="w-full sm:w-auto border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 outline-none cursor-pointer"
                    >
                        <option value="">All Types</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House / Villa</option>
                        <option value="land">Land</option>
                        <option value="commercial">Commercial</option>
                    </select>

                    <select
                        value={filters.propertyMethod}
                        onChange={e => handleFilterChange("propertyMethod", e.target.value)}
                        className="w-full sm:w-auto border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 outline-none cursor-pointer"
                    >
                        <option value="">Buy / Rent</option>
                        <option value="sale">Sale</option>
                        <option value="rent">Rent</option>
                        <option value="lease">Lease</option>
                    </select>

                    <button
                        onClick={handleSearch}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                        <Search size={14} /> Search
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    <div className="col-span-1 lg:col-span-3">
                        <Filters filters={filters} onChange={handleFilterChange} onClear={clearFilters} />
                    </div>

                    <div className="col-span-1 lg:col-span-6">

                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base font-semibold text-gray-900">Properties</h2>
                            <p className="text-xs text-gray-400">
                                {loading ? "Loading..." : pagination
                                    ? `${pagination.total} result${pagination.total !== 1 ? "s" : ""}`
                                    : ""
                                }
                            </p>
                        </div>

                        {loading ? (
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-44 bg-white rounded-2xl border border-gray-100 animate-pulse" />
                                ))}
                            </div>
                        ) : !items?.length ? (
                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                <Search size={28} className="text-gray-300 mb-3" strokeWidth={1.5} />
                                <p className="text-gray-600 font-medium text-sm">No properties found</p>
                                <p className="text-xs text-gray-400 mt-1">Try adjusting your filters</p>
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 px-4 h-9 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                                >
                                    Clear filters
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">

                                {recent.length > 0 && (
                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <Clock size={12} className="text-blue-600" />
                                            <p className="text-xs font-semibold text-gray-700">Recently Added</p>
                                            <span className="text-xs text-gray-400">— last 7 days</span>
                                        </div>
                                        <div className="space-y-3">
                                            {recent.map(p => (
                                                <PropertyCard key={p._id} property={p}
                                                    saved={saved.includes(p._id)}
                                                    onToggleSave={toggleSave} />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {rest.length > 0 && (
                                    <div>
                                        {recent.length > 0 && (
                                            <p className="text-xs font-semibold text-gray-700 mb-3">All Listings</p>
                                        )}
                                        <div className="space-y-3">
                                            {rest.map(p => (
                                                <PropertyCard key={p._id} property={p}
                                                    saved={saved.includes(p._id)}
                                                    onToggleSave={toggleSave} />
                                            ))}
                                        </div>
                                    </div>
                                )}

                            </div>
                        )}

                        {/* Pagination */}
                        {pagination && pagination.totalPages > 1 && (
                            <div className="flex flex-col sm:flex-row items-center justify-between mt-6 pt-4 border-t border-gray-200 gap-3">
                                <p className="text-xs text-gray-400">
                                    Page {pagination.page} of {pagination.totalPages}
                                </p>
                                <div className="flex items-center gap-1 flex-wrap justify-center">
                                    <button
                                        onClick={() => setPage(p => p - 1)}
                                        disabled={page === 1}
                                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ChevronLeft size={14} />
                                    </button>

                                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(p => (
                                        <button
                                            key={p}
                                            onClick={() => setPage(p)}
                                            className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors
                                                ${p === page
                                                    ? "bg-gray-900 text-white"
                                                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                                                }`}
                                        >
                                            {p}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() => setPage(p => p + 1)}
                                        disabled={page === pagination.totalPages}
                                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Recommended */}
                    <div className="col-span-1 lg:col-span-3">
                        <div className="sticky top-24 bg-white border border-gray-100 rounded-2xl p-5">
                            <h2 className="text-sm font-semibold text-gray-900 mb-4">Recommended</h2>
                            <div className="space-y-4">
                                {(recommended || []).slice(0, 4).map(p => (
                                    <Link key={p._id} to={`/property/${p._id}`} className="flex gap-3 group">
                                        <img
                                            src={
                                                p.images?.[0]
                                                    ? p.images[0].startsWith("http")
                                                        ? p.images[0]
                                                        : `http://localhost:5000${p.images[0]}`
                                                    : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200"
                                            }
                                            alt=""
                                            className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                                                {p.title}
                                            </p>
                                            <p className="text-[11px] text-gray-400 mt-0.5">{p.location?.city}</p>
                                            <p className="text-xs font-bold text-blue-600 mt-1">{formatPrice(p.price)}</p>
                                        </div>
                                    </Link>
                                ))}
                                {(!items || items.length === 0) && !loading && (
                                    <p className="text-xs text-gray-400">No recommendations yet</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Properties