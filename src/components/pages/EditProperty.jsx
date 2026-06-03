import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import {
    ChevronLeft, Check, AlertCircle,
    Loader2, IndianRupee,
    Car, Dumbbell, Waves, ShieldCheck, Trees, Wifi
} from "lucide-react"
import { viewProperty, updateProperty } from "../../redux/slices/propertySlice.js"

const PROPERTY_TYPES = [
    { value: "apartment",  label: "Apartment"     },
    { value: "house",      label: "House / Villa" },
    { value: "land",       label: "Land / Plot"   },
    { value: "commercial", label: "Commercial"    },
]

const PROPERTY_METHODS = [
    { value: "sale",  label: "For Sale"  },
    { value: "rent",  label: "For Rent"  },
    { value: "lease", label: "For Lease" },
]

const FACILITIES = [
    { label: "Parking",  icon: Car         },
    { label: "Gym",      icon: Dumbbell    },
    { label: "Pool",     icon: Waves       },
    { label: "Security", icon: ShieldCheck },
    { label: "Garden",   icon: Trees       },
    { label: "Wi-Fi",    icon: Wifi        },
]

const inputCls = "w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all"

function Field({ label, error, children }) {
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
            {children}
            {error && (
                <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
                    <AlertCircle size={12} /> {error}
                </p>
            )}
        </div>
    )
}

function EditProperty() {

    const { id }   = useParams()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { selectedProperty: property, loading } =
        useSelector(s => s.properties)

    const [form,    setForm]    = useState(null)
    const [errors,  setErrors]  = useState({})
    const [saving,  setSaving]  = useState(false)
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        dispatch(viewProperty(id))
    }, [dispatch, id])

    useEffect(() => {
        if (property && property._id === id) {
            setForm({
                title:          property.title          || "",
                description:    property.description    || "",
                price:          property.price          || "",
                propertyType:   property.propertyType   || "",
                propertyMethod: property.propertyMethod || "",
                facilities:     property.facilities     || [],
                location: {
                    city:    property.location?.city    || "",
                    state:   property.location?.state   || "",
                    address: property.location?.address || "",
                },
            })
        }
    }, [property, id])

    const set = (name, value) =>
        setForm(p => ({ ...p, [name]: value }))

    const setLocation = (name, value) =>
        setForm(p => ({ ...p, location: { ...p.location, [name]: value } }))

    const handleChange = (e) => {
        set(e.target.name, e.target.value)
        if (errors[e.target.name])
            setErrors(p => ({ ...p, [e.target.name]: undefined }))
    }

    const handleLocationChange = (e) => {
        setLocation(e.target.name, e.target.value)
        if (errors[e.target.name])
            setErrors(p => ({ ...p, [e.target.name]: undefined }))
    }

    const toggleFacility = (label) =>
        set("facilities",
            form.facilities.includes(label)
                ? form.facilities.filter(f => f !== label)
                : [...form.facilities, label]
        )

    const validate = () => {
        const e = {}
        if (!form.title.trim())          e.title          = "Title is required"
        if (!form.description.trim())    e.description    = "Description is required"
        if (!form.price)                 e.price          = "Price is required"
        if (!form.propertyType)          e.propertyType   = "Select property type"
        if (!form.propertyMethod)        e.propertyMethod = "Select listing type"
        if (!form.location.city.trim())  e.city           = "City is required"
        if (!form.location.state.trim()) e.state          = "State is required"
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return
        setSaving(true)
        const result = await dispatch(updateProperty({ id, data: form }))
        setSaving(false)
        if (updateProperty.fulfilled.match(result)) {
            setSuccess(true)
            setTimeout(() => navigate(`/property/${id}`), 1500)
        }
    }

    const isLand = form?.propertyType === "land"

    if (loading || !form) {
        return (
            <div className="min-h-screen bg-[#f6f8fc] flex items-center justify-center">
                <Loader2 size={28} className="animate-spin text-gray-400" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#f6f8fc] px-6 py-10">
            <div className="max-w-2xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate(`/property/${id}`)}
                        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors mb-4"
                    >
                        <ChevronLeft size={16} /> Back to property
                    </button>
                    <p className="text-xs tracking-[0.2em] font-semibold text-gray-400 uppercase mb-1">
                        Edit Listing
                    </p>
                    <h1 className="text-2xl font-semibold text-gray-900">Update Property</h1>
                </div>

                {success && (
                    <div className="flex items-center gap-2.5 px-4 py-3 mb-6 rounded-xl bg-green-50 border border-green-100">
                        <Check size={15} className="text-green-600" />
                        <p className="text-sm text-green-700 font-medium">Updated successfully! Redirecting...</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5">

                    <Field label="Property Title" error={errors.title}>
                        <input name="title" value={form.title} onChange={handleChange}
                            placeholder="e.g. Spacious 3 BHK in Anna Nagar"
                            className={inputCls} />
                    </Field>

                    <Field label="Description" error={errors.description}>
                        <textarea name="description" value={form.description} onChange={handleChange}
                            placeholder="Describe key features..."
                            rows={4}
                            className={`${inputCls} h-auto py-3 resize-none`} />
                    </Field>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label="Property Type" error={errors.propertyType}>
                            <select name="propertyType" value={form.propertyType} onChange={handleChange}
                                className={`${inputCls} cursor-pointer`}>
                                <option value="">Select type</option>
                                {PROPERTY_TYPES.map(t => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Listed For" error={errors.propertyMethod}>
                            <select name="propertyMethod" value={form.propertyMethod} onChange={handleChange}
                                className={`${inputCls} cursor-pointer`}>
                                <option value="">Select method</option>
                                {PROPERTY_METHODS.map(m => (
                                    <option key={m.value} value={m.value}>{m.label}</option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <Field label="Price" error={errors.price}>
                        <div className="relative">
                            <IndianRupee size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" strokeWidth={1.75} />
                            <input type="number" name="price" value={form.price} onChange={handleChange}
                                placeholder="e.g. 2500000"
                                className={`${inputCls} pl-9`} />
                        </div>
                    </Field>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label="City" error={errors.city}>
                            <input name="city" value={form.location.city} onChange={handleLocationChange}
                                placeholder="Chennai" className={inputCls} />
                        </Field>
                        <Field label="State" error={errors.state}>
                            <input name="state" value={form.location.state} onChange={handleLocationChange}
                                placeholder="Tamil Nadu" className={inputCls} />
                        </Field>
                    </div>

                    <Field label="Full Address">
                        <input name="address" value={form.location.address} onChange={handleLocationChange}
                            placeholder="Flat no., street, area, pincode" className={inputCls} />
                    </Field>

                    {!isLand && (
                        <Field label="Amenities">
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                                {FACILITIES.map(({ label, icon: Icon }) => {
                                    const on = form.facilities.includes(label)
                                    return (
                                        <button key={label} type="button" onClick={() => toggleFacility(label)}
                                            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all
                                                ${on
                                                    ? "bg-gray-900 border-gray-900 text-white"
                                                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
                                                }`}>
                                            <Icon size={15} strokeWidth={1.75} /> {label}
                                        </button>
                                    )
                                })}
                            </div>
                        </Field>
                    )}

                    <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => navigate(`/property/${id}`)}
                            className="px-5 h-11 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 px-6 h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors disabled:opacity-60"
                        >
                            {saving
                                ? <><Loader2 size={15} className="animate-spin" /> Saving...</>
                                : <><Check size={15} /> Save Changes</>
                            }
                        </button>
                    </div>

                </form>

            </div>
        </div>
    )
}

export default EditProperty