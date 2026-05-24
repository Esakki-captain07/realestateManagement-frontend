import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Building2, Users, ShieldCheck, ShieldAlert, Check, X, ChevronRight } from "lucide-react"
import api from "../../service/api.js"

function timeAgo(date) {
    const diff = Math.floor((Date.now() - new Date(date)) / 60000)
    if (diff < 60)   return `${diff}m ago`
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`
    return `${Math.floor(diff / 1440)}d ago`
}

function StatCard({ icon: Icon, label, value, color }) {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={20} strokeWidth={1.75} className="text-white" />
            </div>
            <div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-0.5">
                    {value ?? <span className="w-10 h-5 bg-gray-100 rounded animate-pulse inline-block" />}
                </p>
            </div>
        </div>
    )
}

function Avatar({ name, color }) {
    const initials = (name || "U").split(" ").slice(0, 2).map(w => w[0]?.toUpperCase()).join("")
    return (
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${color}`}>
            {initials}
        </div>
    )
}

function SectionHeader({ title, count, viewTo }) {
    return (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
                {count > 0 && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-600">
                        {count}
                    </span>
                )}
            </div>
            {viewTo && (
                <Link to={viewTo} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors">
                    View all <ChevronRight size={12} />
                </Link>
            )}
        </div>
    )
}

function Empty({ icon: Icon, text }) {
    return (
        <div className="py-10 flex flex-col items-center gap-2">
            <Icon size={24} className="text-gray-200" strokeWidth={1.5} />
            <p className="text-xs text-gray-400">{text}</p>
        </div>
    )
}

function AdminDashboard() {

    const [stats,   setStats]   = useState(null)
    const [users,   setUsers]   = useState([])
    const [sellers, setSellers] = useState([])
    const [pending, setPending] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => { loadAll() }, [])

    const loadAll = async () => {
        setLoading(true)
        try {
            const [statsRes, usersRes, sellersRes, pendingRes] = await Promise.all([
                api.get("/users/stats"),
                api.get("/users/all?role=user&limit=5"),
                api.get("/users/all?role=seller&limit=5"),
                api.get("/users/sellers/pending"),
            ])
            setStats(statsRes.data)
            setUsers(usersRes.data.users || [])
            setSellers(sellersRes.data.users || [])
            setPending(pendingRes.data.users || [])
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const handleApproveSeller = async (id) => {
        try {
            await api.patch(`/users/sellers/${id}/approve`)
            setPending(p => p.filter(x => x._id !== id))
            setStats(p => p ? { ...p, pendingSellers: p.pendingSellers - 1, approvedSellers: p.approvedSellers + 1 } : p)
        } catch (err) { console.error(err) }
    }

    const handleRejectSeller = async (id) => {
        try {
            await api.patch(`/users/sellers/${id}/reject`)
            setPending(p => p.filter(x => x._id !== id))
            setStats(p => p ? { ...p, pendingSellers: p.pendingSellers - 1 } : p)
        } catch (err) { console.error(err) }
    }

    return (
        <div className="min-h-screen bg-[#f6f8fc]">
            <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

                <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Admin</p>
                    <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
                </div>

                {/* 4 stat cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard icon={Building2}   label="Total Properties"  value={stats?.totalProperties}  color="bg-blue-500" />
                    <StatCard icon={Users}        label="Total Users"       value={stats?.totalUsers}       color="bg-violet-500" />
                    <StatCard icon={ShieldCheck}  label="Approved Sellers"  value={stats?.approvedSellers}  color="bg-green-500" />
                    <StatCard icon={ShieldAlert}  label="Pending Sellers"   value={stats?.pendingSellers}   color="bg-amber-500" />
                </div>

                {/* pending seller verifications */}
                <div className="bg-white rounded-2xl border border-gray-100">
                    <SectionHeader
                        title="Pending Seller Verifications"
                        count={pending.length}
                    />

                    {loading ? (
                        <div className="p-5 space-y-3">
                            {[1, 2].map(i => <div key={i} className="h-10 bg-gray-50 rounded-xl animate-pulse" />)}
                        </div>
                    ) : pending.length === 0 ? (
                        <Empty icon={ShieldCheck} text="No pending verifications" />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-50">
                                        {["Name", "Email", "Company", "PAN", "Phone", "Actions"].map(h => (
                                            <th key={h} className="text-left text-xs font-medium text-gray-400 px-6 py-3">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {pending.map(s => (
                                        <tr key={s._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-3.5">
                                                <div className="flex items-center gap-2.5">
                                                    <Avatar name={s.userName} color="bg-amber-100 text-amber-600" />
                                                    <span className="text-sm font-medium text-gray-900">{s.userName}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3.5 text-sm text-gray-500">{s.userEmail}</td>
                                            <td className="px-6 py-3.5 text-sm text-gray-500">{s.companyName || "—"}</td>
                                            <td className="px-6 py-3.5 text-sm font-mono text-gray-500 uppercase">{s.panNo || "—"}</td>
                                            <td className="px-6 py-3.5 text-sm text-gray-500">{s.userPhone || "—"}</td>
                                            <td className="px-6 py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => handleApproveSeller(s._id)}
                                                        className="flex items-center gap-1 px-3 h-7 rounded-lg bg-green-600 text-white text-xs font-medium hover:bg-green-700 transition-all"
                                                    >
                                                        <Check size={12} /> Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectSeller(s._id)}
                                                        className="flex items-center gap-1 px-3 h-7 rounded-lg border border-red-200 text-red-500 text-xs font-medium hover:bg-red-50 transition-all"
                                                    >
                                                        <X size={12} /> Reject
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* users + sellers side by side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Users */}
                    <div className="bg-white rounded-2xl border border-gray-100">
                        <SectionHeader title="Recent Users" count={users.length} viewTo="/admin/users?role=user" />
                        {loading ? (
                            <div className="p-4 space-y-3">
                                {[1,2,3,4,5].map(i => <div key={i} className="h-10 bg-gray-50 rounded-xl animate-pulse" />)}
                            </div>
                        ) : users.length === 0 ? (
                            <Empty icon={Users} text="No users yet" />
                        ) : (
                            <div className="divide-y divide-gray-50">
                                {users.map(u => (
                                    <div key={u._id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                                        <Avatar name={u.userName} color="bg-violet-100 text-violet-600" />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium text-gray-900 truncate">{u.userName}</p>
                                            <p className="text-xs text-gray-400 truncate">{u.userEmail}</p>
                                        </div>
                                        <span className="text-xs text-gray-300 flex-shrink-0">{timeAgo(u.createdAt)}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Approved Sellers */}
                    <div className="bg-white rounded-2xl border border-gray-100">
                        <SectionHeader title="Approved Sellers" count={sellers.length} viewTo="/admin/users?role=seller" />
                        {loading ? (
                            <div className="p-4 space-y-3">
                                {[1,2,3,4,5].map(i => <div key={i} className="h-10 bg-gray-50 rounded-xl animate-pulse" />)}
                            </div>
                        ) : sellers.length === 0 ? (
                            <Empty icon={ShieldCheck} text="No approved sellers yet" />
                        ) : (
                            <div className="divide-y divide-gray-50">
                                {sellers.map(s => (
                                    <div key={s._id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                                        <Avatar name={s.userName} color="bg-green-100 text-green-600" />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium text-gray-900 truncate">{s.userName}</p>
                                            <p className="text-xs text-gray-400 truncate">{s.companyName || s.userEmail}</p>
                                        </div>
                                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex-shrink-0">
                                            Seller
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>

            </div>
        </div>
    )
}

export default AdminDashboard