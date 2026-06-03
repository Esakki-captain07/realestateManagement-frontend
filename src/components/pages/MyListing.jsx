import { useEffect, useState, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import {
    MapPin, Pencil, Trash2, Plus, Home,
    Search, ChevronUp, ChevronDown,
    ChevronLeft, ChevronRight, MoreVertical, Eye, AlertTriangle
} from "lucide-react"
import { fetchMyListings, deleteProperty } from "../../redux/slices/propertySlice.js"

function formatPrice(price) {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
    return `₹${price?.toLocaleString()}`
}

function DeleteModal({ title, onConfirm, onCancel }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={e => e.target === e.currentTarget && onCancel()}
        >
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
                    <AlertTriangle size={22} className="text-red-500" strokeWidth={1.75} />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Delete Property?</h3>
                <p className="text-sm text-gray-400 leading-6 mb-6">
                    <span className="font-medium text-gray-600">"{title}"</span> will be permanently deleted. This cannot be undone.
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 h-10 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 h-10 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

function ActionMenu({ property, onDelete }) {
    const [open, setOpen] = useState(false)
    const [pos, setPos] = useState({ top: 0, right: 0 })
    const btnRef = useRef(null)

    useEffect(() => {
        const handler = (e) => {
            if (btnRef.current && !btnRef.current.contains(e.target)) setOpen(false)
        }
        document.addEventListener("mousedown", handler)
        return () => document.removeEventListener("mousedown", handler)
    }, [])

    const handleOpen = () => {
        const rect = btnRef.current.getBoundingClientRect()
        setPos({
            top: rect.bottom + window.scrollY + 4,
            right: window.innerWidth - rect.right,
        })
        setOpen(v => !v)
    }

    return (
        <div ref={btnRef}>
            <button
                onClick={handleOpen}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
            >
                <MoreVertical size={15} strokeWidth={2} />
            </button>

            {open && (
                <div
                    style={{ position: "absolute", top: pos.top, right: pos.right }}
                    className="z-50 w-40 bg-white rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden"
                >
                    <Link
                        to={`/property/${property._id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <Eye size={14} strokeWidth={1.75} className="text-gray-400" /> View
                    </Link>
                    <Link
                        to={`/edit-property/${property._id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <Pencil size={14} strokeWidth={1.75} className="text-gray-400" /> Edit
                    </Link>
                    <div className="border-t border-gray-100" />
                    <button
                        onClick={() => { onDelete(property._id, property.title); setOpen(false) }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                        <Trash2 size={14} strokeWidth={1.75} /> Delete
                    </button>
                </div>
            )}
        </div>
    )
}

function SortTh({ label, field, sortBy, order, onSort }) {
    const active = sortBy === field
    return (
        <th
            onClick={() => onSort(field)}
            className="text-left text-xs font-medium text-gray-400 px-5 py-3.5 cursor-pointer select-none hover:text-gray-600 transition-colors"
        >
            <div className="flex items-center gap-1">
                {label}
                <span className="flex flex-col">
                    <ChevronUp size={10} className={active && order === "asc" ? "text-gray-900" : "text-gray-300"} />
                    <ChevronDown size={10} className={active && order === "desc" ? "text-gray-900" : "text-gray-300"} />
                </span>
            </div>
        </th>
    )
}

function EmptyState({ hasFilters }) {
    return (
        <tr>
            <td colSpan={6}>
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                        <Home size={24} className="text-gray-400" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-gray-800 font-semibold text-sm">
                        {hasFilters ? "No results found" : "No listings yet"}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1 max-w-xs leading-5">
                        {hasFilters ? "Try clearing filters or changing your search." : "You haven't posted any properties yet."}
                    </p>
                    {!hasFilters && (
                        <Link
                            to="/create-property"
                            className="mt-5 flex items-center gap-2 px-5 h-9 rounded-xl bg-gray-900 text-white text-xs font-medium hover:bg-black transition-colors"
                        >
                            <Plus size={13} /> Post a Property
                        </Link>
                    )}
                </div>
            </td>
        </tr>
    )
}

function MyListings() {

    const dispatch = useDispatch()
    const { items, loading, pagination } = useSelector(s => s.properties)

    const [search, setSearch] = useState("")
    const [propertyType, setPropertyType] = useState("")
    const [propertyMethod, setPropertyMethod] = useState("")
    const [sortBy, setSortBy] = useState("createdAt")
    const [order, setOrder] = useState("desc")
    const [page, setPage] = useState(1)
    const [limit, setLimit] = useState(10)
    const [deleteTarget, setDeleteTarget] = useState(null)

    useEffect(() => {
        dispatch(fetchMyListings({ search, propertyType, propertyMethod, sortBy, order, page, limit }))
    }, [dispatch, search, propertyType, propertyMethod, sortBy, order, page, limit])

    const handleFilter = (setter) => (val) => { setter(val); setPage(1) }

    const handleSort = (field) => {
        if (sortBy === field) setOrder(o => o === "asc" ? "desc" : "asc")
        else { setSortBy(field); setOrder("desc") }
        setPage(1)
    }

    const handleDeleteClick = (id, title) => setDeleteTarget({ id, title })

    const handleDeleteConfirm = () => {
        dispatch(deleteProperty(deleteTarget.id))
        setDeleteTarget(null)
    }

    const hasFilters = !!(search || propertyType || propertyMethod)
    const totalSale = items?.filter(p => p.propertyMethod === "sale").length || 0
    const totalRent = items?.filter(p => p.propertyMethod === "rent").length || 0

    return (
        <div className="min-h-screen bg-[#f6f8fc] px-6 py-10">
            <div className="max-w-6xl mx-auto">

                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-xs tracking-[0.2em] font-semibold text-gray-400 uppercase mb-1">Dashboard</p>
                        <h1 className="text-2xl font-semibold text-gray-900">My Listings</h1>
                    </div>
                    <Link
                        to="/create-property"
                        className="flex items-center gap-2 px-5 h-10 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors"
                    >
                        <Plus size={15} /> New Listing
                    </Link>
                </div>

                {items?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        {[
                            { label: "Total Properties", value: pagination?.total ?? items.length, color: "text-gray-900" },
                            { label: "For Sale", value: totalSale, color: "text-blue-600" },
                            { label: "For Rent", value: totalRent, color: "text-purple-600" },
                        ].map(stat => (
                            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
                                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                                <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-4">
                    <div className="flex items-center gap-2 flex-1 min-w-[200px] border border-gray-200 bg-white rounded-xl px-3 py-2">
                        <Search size={14} className="text-gray-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search by title or city..."
                            value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1) }}
                            className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
                        />
                    </div>

                    <select
                        value={propertyType}
                        onChange={e => handleFilter(setPropertyType)(e.target.value)}
                        className="w-full sm:w-auto border border-gray-200 bg-white rounded-xl px-3 py-2 text-sm text-gray-700 outline-none cursor-pointer"
                    >
                        <option value="">All Types</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House / Villa</option>
                        <option value="land">Land</option>
                        <option value="commercial">Commercial</option>
                    </select>

                    <select
                        value={propertyMethod}
                        onChange={e => handleFilter(setPropertyMethod)(e.target.value)}
                        className="w-full sm:w-auto border border-gray-200 bg-white rounded-xl px-3 py-2 text-sm text-gray-700 outline-none cursor-pointer"
                    >
                        <option value="">All</option>
                        <option value="sale">For Sale</option>
                        <option value="rent">For Rent</option>
                        <option value="lease">For Lease</option>
                    </select>

                    {hasFilters && (
                        <button
                            onClick={() => { setSearch(""); setPropertyType(""); setPropertyMethod(""); setPage(1) }}
                            className="text-xs text-gray-400 hover:text-gray-700 transition-colors px-2"
                        >
                            Clear
                        </button>
                    )}
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-sm min-w-[700px]">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs font-medium text-gray-400 px-5 py-3.5">Property</th>
                                    <th className="text-left text-xs font-medium text-gray-400 px-5 py-3.5">Location</th>
                                    <th className="text-left text-xs font-medium text-gray-400 px-5 py-3.5">Type</th>
                                    <SortTh label="Price" field="price" sortBy={sortBy} order={order} onSort={handleSort} />
                                    <SortTh label="Date" field="createdAt" sortBy={sortBy} order={order} onSort={handleSort} />
                                    <th className="px-5 py-3.5" />
                                </tr>
                            </thead>

                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                [1, 2, 3].map(i => (
                                    <tr key={i}>
                                        <td colSpan={6} className="px-5 py-4">
                                            <div className="h-8 bg-gray-100 rounded-lg animate-pulse" />
                                        </td>
                                    </tr>
                                ))
                            ) : !items?.length ? (
                                <EmptyState hasFilters={hasFilters} />
                            ) : (
                                items.map(property => (
                                    <tr key={property._id} className="hover:bg-gray-50 transition-colors">

                                        <td className="px-5 py-3.5">
                                            <p className="font-medium text-gray-900 truncate max-w-[160px]">
                                                {property.title}
                                            </p>
                                        </td>

                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-1">
                                                <MapPin size={11} className="text-gray-400 flex-shrink-0" />
                                                <span className="text-xs text-gray-500">
                                                    {property.location?.city}, {property.location?.state}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5">
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-xs font-medium text-gray-700 capitalize">{property.propertyType}</span>
                                                <span className="text-[11px] text-gray-400 capitalize">For {property.propertyMethod}</span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5">
                                            <span className="font-semibold text-blue-600">{formatPrice(property.price)}</span>
                                        </td>

                                        <td className="px-5 py-3.5">
                                            <span className="text-xs text-gray-400">
                                                {new Date(property.createdAt).toLocaleDateString("en-IN", {
                                                    day: "numeric", month: "short", year: "numeric"
                                                })}
                                            </span>
                                        </td>

                                        <td className="px-5 py-3.5">
                                            <ActionMenu
                                                property={property}
                                                onDelete={handleDeleteClick}
                                            />
                                        </td>

                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                    {pagination && (
                        <div className="flex flex-col sm:flex-row items-center justify-between px-5 py-4 border-t border-gray-100 gap-3">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs text-gray-400 hidden sm:inline">Rows per page</span>
                                <select
                                    value={limit}
                                    onChange={e => { setLimit(Number(e.target.value)); setPage(1) }}
                                    className="border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-700 outline-none cursor-pointer"
                                >
                                    <option value={10}>10</option>
                                    <option value={20}>20</option>
                                    <option value={50}>50</option>
                                </select>
                                <span className="text-xs text-gray-400">
                                    {`${((page - 1) * limit) + 1}–${Math.min(page * limit, pagination.total)} of ${pagination.total}`}
                                </span>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => setPage(p => p - 1)}
                                    disabled={page === 1}
                                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronLeft size={14} />
                                </button>
                                <span className="text-xs text-gray-600 px-2">
                                    Page {page} of {pagination?.totalPages ?? "..."}
                                </span>
                                <button
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={!pagination || page === pagination.totalPages}
                                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>

            {deleteTarget && (
                <DeleteModal
                    title={deleteTarget.title}
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}

        </div>
    )
}

export default MyListings