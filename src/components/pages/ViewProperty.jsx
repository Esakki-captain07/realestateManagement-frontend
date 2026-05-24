import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, Link } from "react-router-dom"
import {
    MapPin, Phone, Mail, User,
    ChevronLeft, Building2, Tag,
    IndianRupee, Pencil
} from "lucide-react"
import { viewProperty } from "../../redux/slices/propertySlice.js"

function formatPrice(price) {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
    if (price >= 100000)   return `₹${(price / 100000).toFixed(1)} L`
    return `₹${price?.toLocaleString()}`
}

function InfoRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-gray-400" strokeWidth={1.75} />
            </div>
            <div>
                <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                <p className="text-sm font-medium text-gray-800">{value || "—"}</p>
            </div>
        </div>
    )
}

function ViewProperty() {

    const { id }   = useParams()
    const dispatch = useDispatch()

    const { selectedProperty: property, loading } =
        useSelector(s => s.properties)

    const { user } = useSelector(s => s.auth)

    useEffect(() => {
        dispatch(viewProperty(id))
    }, [dispatch, id])

    const isOwner = user?._id === property?.postedBy?._id

    if (loading || !property) {
        return (
            <div className="min-h-screen bg-[#f6f8fc] px-6 py-10">
                <div className="max-w-5xl mx-auto space-y-4">
                    <div className="h-80 bg-white rounded-2xl animate-pulse" />
                    <div className="h-48 bg-white rounded-2xl animate-pulse" />
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#f6f8fc] px-6 py-10">
            <div className="max-w-5xl mx-auto">

                {/* Back + Edit */}
                <div className="flex items-center justify-between mb-6">
                    <Link
                        to="/properties"
                        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
                    >
                        <ChevronLeft size={16} /> 
                    </Link>

                    {isOwner && (
                        <Link
                            to={`/edit-property/${property._id}`}
                            className="flex items-center gap-2 px-4 h-9 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors"
                        >
                            <Pencil size={13} strokeWidth={2} /> 
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 space-y-5">

                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900"
                                alt={property.title}
                                className="w-full h-72 object-cover"
                            />
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-6">
                            <div className="flex items-start justify-between gap-3 mb-3">
                                <h1 className="text-xl font-semibold text-gray-900 leading-snug">
                                    {property.title}
                                </h1>
                                <span className="flex-shrink-0 text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 capitalize">
                                    For {property.propertyMethod}
                                </span>
                            </div>

                            <div className="flex items-center gap-1 mb-4">
                                <MapPin size={13} className="text-gray-400" />
                                <span className="text-sm text-gray-500">
                                    {property.location?.address}, {property.location?.city}, {property.location?.state}
                                </span>
                            </div>

                            <p className="text-2xl font-bold text-blue-600 mb-5">
                                {formatPrice(property.price)}
                            </p>

                            {property.facilities?.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {property.facilities.map(f => (
                                        <span key={f} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-3">Description</h2>
                            <p className="text-sm text-gray-500 leading-7">
                                {property.description}
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-2">Property Details</h2>
                            <InfoRow icon={Building2} label="Property Type" value={property.propertyType} />
                            <InfoRow icon={Tag}       label="Listed For"    value={`For ${property.propertyMethod}`} />
                            <InfoRow icon={MapPin}    label="City"          value={property.location?.city} />
                            <InfoRow icon={MapPin}    label="State"         value={property.location?.state} />
                            <InfoRow icon={IndianRupee} label="Price"       value={formatPrice(property.price)} />
                        </div>

                    </div>

                    <div className="space-y-5">
                        <div className="bg-white rounded-2xl border border-gray-100 p-6">
                            <h2 className="text-sm font-semibold text-gray-900 mb-4">Posted By</h2>

                            <div className="flex items-center gap-3 mb-5">
                                {property.postedBy?.profileImg ? (
                                    <img
                                        src={property.postedBy.profileImg}
                                        alt=""
                                        className="w-12 h-12 rounded-xl object-cover"
                                    />
                                ) : (
                                    <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center text-sm font-bold">
                                        {property.postedBy?.userName?.[0]?.toUpperCase() || "U"}
                                    </div>
                                )}
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">
                                        {property.postedBy?.userName}
                                    </p>
                                    {property.postedBy?.companyName && (
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            {property.postedBy.companyName}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-3">
                                {property.postedBy?.userPhone && (
                                    <a
                                        href={`tel:${property.postedBy.userPhone}`}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                                    >
                                        <Phone size={14} className="text-gray-400" strokeWidth={1.75} />
                                        <span className="text-sm text-gray-700">{property.postedBy.userPhone}</span>
                                    </a>
                                )}
                                {property.postedBy?.userEmail && (
                                    <a
                                        href={`mailto:${property.postedBy.userEmail}`}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                                    >
                                        <Mail size={14} className="text-gray-400" strokeWidth={1.75} />
                                        <span className="text-sm text-gray-700 truncate">{property.postedBy.userEmail}</span>
                                    </a>
                                )}
                            </div>

                        </div>

                        <div className={`rounded-2xl border p-4 ${
                            property.verificationStatus === "Approved"
                                ? "bg-green-50 border-green-100"
                                : "bg-amber-50 border-amber-100"
                        }`}>
                            <p className={`text-xs font-semibold ${
                                property.verificationStatus === "Approved"
                                    ? "text-green-700"
                                    : "text-amber-700"
                            }`}>
                                {property.verificationStatus === "Approved"
                                    ? "✓ Verified Listing"
                                    : "⏳ Pending Verification"
                                }
                            </p>
                            <p className={`text-xs mt-1 ${
                                property.verificationStatus === "Approved"
                                    ? "text-green-600"
                                    : "text-amber-600"
                            }`}>
                                {property.verificationStatus === "Approved"
                                    ? "This listing has been verified by our team."
                                    : "This listing is under review."
                                }
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default ViewProperty