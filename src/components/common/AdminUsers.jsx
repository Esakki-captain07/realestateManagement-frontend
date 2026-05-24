import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { Users, ShieldCheck, Search, ChevronLeft, ChevronRight, X } from "lucide-react"
import api from "../../service/api.js"

function timeAgo(date) {
    const diff = Math.floor((Date.now() - new Date(date)) / 60000)
    if (diff < 60)   return `${diff}m ago`
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`
    return `${Math.floor(diff / 1440)}d ago`
}

function Avatar({ name, color }) {
    const initials = (name || "U").split(" ").slice(0, 2).map(w => w[0]?.toUpperCase()).join("")
    return (
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${color}`}>
            {initials}
        </div>
    )
}

const LIMIT = 10

function AdminUsers() {

    const [searchParams, setSearchParams] = useSearchParams()

    const [tab,      setTab]      = useState(searchParams.get("role") || "user")
    const [search,   setSearch]   = useState("")
    const [users,    setUsers]    = useState([])
    const [total,    setTotal]    = useState(0)
    const [page,     setPage]     = useState(1)
    const [loading,  setLoading]  = useState(true)

    useEffect(() => {
        setPage(1)
    }, [tab, search])

    useEffect(() => {
        fetchUsers()
    }, [tab, page, search])

    const fetchUsers = async () => {
        setLoading(true)
        try {
            const params = new URLSearchParams({
                role:  tab,
                page,
                limit: LIMIT,
            })
            if (search.trim()) params.set("searchkeyword", search.trim())

            const { data } = await api.get(`/users/all?${params.toString()}`)
            setUsers(data.users || [])
            setTotal(data.total || 0)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const switchTab = (t) => {
        setTab(t)
        setSearch("")
        setSearchParams({ role: t })
    }

    const totalPages = Math.ceil(total / LIMIT)

    const isUser   = tab === "user"
    const isSeller = tab === "seller"

    return (
        <div className="min-h-screen bg-[#f6f8fc]">
            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* header */}
                <div className="mb-8">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Admin</p>
                    <h1 className="text-2xl font-semibold text-gray-900">Users & Sellers</h1>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100">

                    {/* tabs + search */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50 flex-wrap gap-3">

                        <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-1">
                            <button
                                onClick={() => switchTab("user")}
                                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all
                                    ${isUser ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-700"}`}
                            >
                                <Users size={14} strokeWidth={1.75} />
                                Users
                                {isUser && total > 0 && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-600 font-semibold">
                                        {total}
                                    </span>
                                )}
                            </button>
                            <button
                                onClick={() => switchTab("seller")}
                                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all
                                    ${isSeller ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-700"}`}
                            >
                                <ShieldCheck size={14} strokeWidth={1.75} />
                                Sellers
                                {isSeller && total > 0 && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-100 text-green-600 font-semibold">
                                        {total}
                                    </span>
                                )}
                            </button>
                        </div>

                        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 w-64 focus-within:border-blue-400 transition-colors">
                            <Search size={13} className="text-gray-400 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder={`Search ${isUser ? "users" : "sellers"}...`}
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full text-sm outline-none text-gray-700 placeholder:text-gray-400"
                            />
                            {search && (
                                <button onClick={() => setSearch("")}>
                                    <X size={12} className="text-gray-400 hover:text-gray-700" />
                                </button>
                            )}
                        </div>

                    </div>

                    {/* table */}
                    {loading ? (
                        <div className="p-6 space-y-3">
                            {[1,2,3,4,5].map(i => (
                                <div key={i} className="h-12 bg-gray-50 rounded-xl animate-pulse" />
                            ))}
                        </div>
                    ) : users.length === 0 ? (
                        <div className="py-20 flex flex-col items-center gap-3">
                            {isUser
                                ? <Users size={32} className="text-gray-200" strokeWidth={1.5} />
                                : <ShieldCheck size={32} className="text-gray-200" strokeWidth={1.5} />
                            }
                            <p className="text-sm text-gray-400">
                                {search ? `No results for "${search}"` : `No ${isUser ? "users" : "sellers"} found`}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-50">
                                        {isUser
                                            ? ["Name", "Email", "Phone", "Joined", "Status"].map(h => (
                                                <th key={h} className="text-left text-xs font-medium text-gray-400 px-6 py-3">{h}</th>
                                            ))
                                            : ["Name", "Email", "Company", "Phone", "Joined", "Status"].map(h => (
                                                <th key={h} className="text-left text-xs font-medium text-gray-400 px-6 py-3">{h}</th>
                                            ))
                                        }
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2.5">
                                                    <Avatar
                                                        name={u.userName}
                                                        color={isUser ? "bg-violet-100 text-violet-600" : "bg-green-100 text-green-600"}
                                                    />
                                                    <span className="text-sm font-medium text-gray-900">{u.userName}</span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-500">{u.userEmail}</td>

                                            {isSeller && (
                                                <td className="px-6 py-4 text-sm text-gray-500">{u.companyName || "—"}</td>
                                            )}

                                            <td className="px-6 py-4 text-sm text-gray-500">{u.userPhone || "—"}</td>

                                            <td className="px-6 py-4 text-sm text-gray-400">{timeAgo(u.createdAt)}</td>

                                            <td className="px-6 py-4">
                                                {isUser ? (
                                                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-600">
                                                        User
                                                    </span>
                                                ) : (
                                                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-700">
                                                        Approved
                                                    </span>
                                                )}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* pagination */}
                    {!loading && totalPages > 1 && (
                        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-50">
                            <p className="text-xs text-gray-400">
                                Showing {(page - 1) * LIMIT + 1}–{Math.min(page * LIMIT, total)} of {total}
                            </p>
                            <div className="flex items-center gap-1.5">
                                <button
                                    onClick={() => setPage(p => p - 1)}
                                    disabled={page === 1}
                                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                >
                                    <ChevronLeft size={14} />
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1)
                                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                                    .reduce((acc, p, i, arr) => {
                                        if (i > 0 && p - arr[i - 1] > 1) acc.push("...")
                                        acc.push(p)
                                        return acc
                                    }, [])
                                    .map((p, i) =>
                                        p === "..." ? (
                                            <span key={`dot-${i}`} className="text-xs text-gray-300 px-1">...</span>
                                        ) : (
                                            <button
                                                key={p}
                                                onClick={() => setPage(p)}
                                                className={`w-8 h-8 rounded-lg text-sm font-medium transition-all
                                                    ${page === p
                                                        ? "bg-blue-600 text-white border border-blue-600"
                                                        : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                                                    }`}
                                            >
                                                {p}
                                            </button>
                                        )
                                    )
                                }

                                <button
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={page === totalPages}
                                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                >
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}

                </div>

            </div>
        </div>
    )
}

export default AdminUsers