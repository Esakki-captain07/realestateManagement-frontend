import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
    FileText, MapPin, ImagePlus,
    ChevronRight, ChevronLeft, Check,
    Car, Dumbbell, Waves, ShieldCheck, Trees, Wifi,
    Building2, Upload, X, IndianRupee, CheckCircle2,
    AlertCircle, Loader2, ShieldAlert
} from "lucide-react"
import { createProperties } from "../../redux/slices/propertySlice.js"
import { setUser } from "../../redux/slices/authSlice.js"
import { usePropertyForm } from "../common/PropertyForm.jsx"
import CreatePropertyBanner from "../common/CreateProertyBanner.jsx"
import SellerVerifyModal from "../common/SellerVerifyModal.jsx"
import api from "../../service/api.js"

const STEPS = [
    { id: 1, label: "Basic Info", icon: FileText  },
    { id: 2, label: "Details",    icon: MapPin    },
    { id: 3, label: "Photos",     icon: ImagePlus },
]

const FACILITIES = [
    { label: "Parking",  icon: Car         },
    { label: "Gym",      icon: Dumbbell    },
    { label: "Pool",     icon: Waves       },
    { label: "Security", icon: ShieldCheck },
    { label: "Garden",   icon: Trees       },
    { label: "Wi-Fi",    icon: Wifi        },
]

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

const STEP_META = {
    1: { title: "Basic Information",  sub: "Property name, type and key details"      },
    2: { title: "Location & Pricing", sub: "Where is it and what's the asking price?" },
    3: { title: "Upload Photos",      sub: "Good photos attract 3x more enquiries"    },
}

const base = `
    w-full h-12 px-4 rounded-xl border bg-white
    text-gray-900 text-sm placeholder:text-gray-400
    focus:outline-none focus:ring-2 transition-all duration-150
`
const inputCls = (error) =>
    `${base} ${error
        ? "border-red-300 focus:ring-red-500/10 focus:border-red-400"
        : "border-gray-200 focus:ring-gray-900/10 focus:border-gray-400"
    }`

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

function Stepper({ step }) {
    return (
        <div className="flex items-center mb-10">
            {STEPS.map((s, i) => {
                const done   = step > s.id
                const active = step === s.id
                const Icon   = s.icon
                return (
                    <div key={s.id} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center gap-2">
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                                ${done   ? "bg-gray-900 text-white" : ""}
                                ${active ? "bg-gray-900 text-white ring-4 ring-gray-900/10" : ""}
                                ${!done && !active ? "bg-gray-100 text-gray-400" : ""}
                            `}>
                                {done ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} strokeWidth={1.75} />}
                            </div>
                            <span className={`text-[11px] font-medium tracking-wide whitespace-nowrap ${active ? "text-gray-900" : "text-gray-400"}`}>
                                {s.label}
                            </span>
                        </div>
                        {i !== STEPS.length - 1 && (
                            <div className="flex-1 mx-3 mb-5">
                                <div className="h-[1px] w-full bg-gray-200 relative">
                                    <div className="absolute inset-y-0 left-0 bg-gray-900 transition-all duration-500"
                                        style={{ width: step > s.id ? "100%" : "0%" }} />
                                </div>
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

function SuccessScreen({ onPostAnother }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-900 flex items-center justify-center mb-6">
                <CheckCircle2 size={36} color="white" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Property Submitted!</h2>
            <p className="text-gray-500 mt-3 max-w-sm leading-7 text-sm">
                Your listing has been sent for admin verification.
                Most properties go live within <span className="font-medium text-gray-700">24 hours</span>.
            </p>
            <div className="flex items-center gap-3 mt-8">
                <button onClick={onPostAnother}
                    className="px-6 h-11 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-150">
                    Post Another Property
                </button>
                <a href="/my-listings"
                    className="px-6 h-11 rounded-xl bg-gray-900 text-white text-sm font-medium flex items-center gap-2 hover:bg-black transition-all duration-150">
                    View My Listings <ChevronRight size={15} />
                </a>
            </div>
        </div>
    )
}

function NotSellerScreen({ onVerify, verificationStatus }) {
    const isPending = verificationStatus === "Pending"
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${isPending ? "bg-amber-100" : "bg-gray-100"}`}>
                <ShieldAlert size={36} strokeWidth={1.5} className={isPending ? "text-amber-500" : "text-gray-500"} />
            </div>
            {isPending ? (
                <>
                    <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Verification Pending</h2>
                    <p className="text-gray-500 mt-3 max-w-sm leading-7 text-sm">
                        Your seller account is under review. You'll be notified once approved —
                        usually within <span className="font-medium text-gray-700">24–48 hours</span>.
                    </p>
                    <div className="mt-6 px-5 py-3 rounded-xl bg-amber-50 border border-amber-100">
                        <p className="text-xs text-amber-700 font-medium">No action needed from your side right now.</p>
                    </div>
                </>
            ) : (
                <>
                    <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Seller Verification Required</h2>
                    <p className="text-gray-500 mt-3 max-w-sm leading-7 text-sm">
                        To post properties, complete a one-time seller verification. It only takes a minute.
                    </p>
                    <button onClick={onVerify}
                        className="mt-8 px-6 h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-all duration-150 flex items-center gap-2">
                        <ShieldAlert size={15} /> Start Verification
                    </button>
                </>
            )}
        </div>
    )
}

function StepOne({ form, isLand, errors, handleChange, toggleFacility }) {
    return (
        <div className="space-y-5">
            <Field label="Property Title" error={errors.title}>
                <input type="text" name="title" value={form.title} onChange={handleChange}
                    placeholder="e.g. Spacious 3 BHK in Anna Nagar" className={inputCls(errors.title)} />
            </Field>
            <Field label="Description" error={errors.description}>
                <textarea name="description" value={form.description} onChange={handleChange}
                    placeholder="Describe key features - floor, furnishing, facing, nearby landmarks"
                    className={`${inputCls(errors.description)} h-32 py-3 resize-none`} />
            </Field>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Property Type" error={errors.propertyType}>
                    <select name="propertyType" value={form.propertyType} onChange={handleChange}
                        className={`${inputCls(errors.propertyType)} appearance-none cursor-pointer`}>
                        <option value="">Select type</option>
                        {PROPERTY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                </Field>
                <Field label="Listed For" error={errors.propertyMethod}>
                    <select name="propertyMethod" value={form.propertyMethod} onChange={handleChange}
                        className={`${inputCls(errors.propertyMethod)} appearance-none cursor-pointer`}>
                        <option value="">Select method</option>
                        {PROPERTY_METHODS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                </Field>
            </div>
            {!isLand ? (
                <Field label="Amenities">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                        {FACILITIES.map(({ label, icon: Icon }) => {
                            const on = form.facilities.includes(label)
                            return (
                                <button key={label} type="button" onClick={() => toggleFacility(label)}
                                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150
                                        ${on ? "bg-gray-900 border-gray-900 text-white" : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"}`}>
                                    <Icon size={15} strokeWidth={1.75} /> {label}
                                </button>
                            )
                        })}
                    </div>
                </Field>
            ) : (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100">
                    <span className="text-amber-600 text-xs font-medium">Amenities are not applicable for land / plot listings.</span>
                </div>
            )}
        </div>
    )
}

function StepTwo({ form, errors, handleChange, handleLocationChange }) {
    return (
        <div className="space-y-5">
            <Field label="Property Price" error={errors.price}>
                <div className="relative">
                    <IndianRupee size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" strokeWidth={1.75} />
                    <input type="number" name="price" value={form.price} onChange={handleChange}
                        placeholder="e.g. 2500000" className={`${inputCls(errors.price)} pl-9`} />
                </div>
            </Field>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="City" error={errors.city}>
                    <input type="text" name="city" value={form.location.city} onChange={handleLocationChange}
                        placeholder="Chennai" className={inputCls(errors.city)} />
                </Field>
                <Field label="State" error={errors.state}>
                    <input type="text" name="state" value={form.location.state} onChange={handleLocationChange}
                        placeholder="Tamil Nadu" className={inputCls(errors.state)} />
                </Field>
            </div>
            <Field label="Full Address" error={errors.address}>
                <input type="text" name="address" value={form.location.address} onChange={handleLocationChange}
                    placeholder="Flat no., street, area, pincode" className={inputCls(errors.address)} />
            </Field>
        </div>
    )
}

function StepThree({ form, errors, addImages, removeImage }) {
    return (
        <div className="space-y-5">
            <Field label="Property Photos" error={errors.images}>
                <label className={`group flex flex-col items-center justify-center h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-150 mt-1
                    ${errors.images ? "border-red-300 hover:border-red-400 bg-red-50/30" : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"}`}>
                    <input type="file" multiple accept="image/*" hidden onChange={e => addImages(e.target.files)} />
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors group-hover:bg-gray-200 ${errors.images ? "bg-red-100" : "bg-gray-100"}`}>
                        <Upload size={20} strokeWidth={1.75} className={errors.images ? "text-red-400" : "text-gray-500"} />
                    </div>
                    <p className="text-sm font-medium text-gray-700">Click to upload photos</p>
                    <span className="text-xs text-gray-400 mt-1">PNG, JPG - Max 10MB each</span>
                </label>
            </Field>
            {form.images.length > 0 && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {form.images.map((img, i) => (
                            <div key={i} className="relative group">
                                <img src={URL.createObjectURL(img)} alt=""
                                    className="w-full h-32 object-cover rounded-xl border border-gray-200" />
                                <button type="button" onClick={() => removeImage(i)}
                                    className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200">
                                    <X size={12} className="text-gray-400 hover:text-red-500" />
                                </button>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400">
                        {form.images.length} photo{form.images.length !== 1 ? "s" : ""} added - hover to remove
                    </p>
                </>
            )}
        </div>
    )
}

function PostProperties() {
    const dispatch = useDispatch()
    const { user, token } = useSelector(s => s.auth)
    const { loading, error: apiError } = useSelector(s => s.properties)

    const [submitted,       setSubmitted]       = useState(false)
    const [verifyModalOpen, setVerifyModalOpen] = useState(false)
    const [userLoading,     setUserLoading]     = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const { data } = await api.get("/users/user_data")
                dispatch(setUser({ user: data.user, token }))
            } catch (err) {
                console.error("Failed to fetch user data", err)
            } finally {
                setUserLoading(false)
            }
        }
        fetchUser()
    }, [])

    const verificationStatus = user?.verificationStatus
    const isApprovedSeller   = user?.isSeller === true && verificationStatus === "Approved"

    const {
        step, form, errors, isLand,
        handleChange, handleLocationChange,
        toggleFacility, addImages, removeImage,
        next, prev, buildFormData ,validate
    } = usePropertyForm()

const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate(3)) return

    const fd = buildFormData()
    const result = await dispatch(createProperties(fd))
    if (createProperties.fulfilled.match(result)) {
        setSubmitted(true)
    }
}

    if (userLoading) {
        return (
            <div className="min-h-screen bg-[#f6f8fc] flex items-center justify-center">
                <Loader2 size={28} className="animate-spin text-gray-400" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#f6f8fc] py-14 px-4">
            <div className="max-w-7xl mx-auto">

                <div className="mb-10">
                    <p className="text-xs tracking-[0.2em] font-semibold text-gray-400 uppercase mb-3">Property Listing</p>
                    <h1 className="text-[40px] font-semibold tracking-tight text-gray-900 leading-tight">List Your Property</h1>
                    <p className="text-gray-500 mt-3 max-w-xl leading-7 text-[15px]">
                        Fill in the details below and submit your listing for admin verification.
                        Most listings go live within 24 hours.
                    </p>
                </div>

                {!submitted && isApprovedSeller && (
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-2.5">
                            <p className="text-sm text-gray-400">Step {step} of 3</p>
                            <p className="text-sm font-medium text-gray-700">{STEP_META[step].title}</p>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-900 rounded-full transition-all duration-500"
                                style={{ width: `${(step / 3) * 100}%` }} />
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-[0_4px_24px_rgba(0,0,0,0.05)] p-5 sm:p-8">

                        {submitted ? (
                            <SuccessScreen onPostAnother={() => setSubmitted(false)} />
                        ) : !isApprovedSeller ? (
                            <NotSellerScreen
                                onVerify={() => setVerifyModalOpen(true)}
                                verificationStatus={verificationStatus}
                            />
                        ) : (
                            <>
                                <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-gray-900">{STEP_META[step].title}</h2>
                                    <p className="text-sm text-gray-400 mt-1">{STEP_META[step].sub}</p>
                                </div>

                                <Stepper step={step} />

                                {apiError && (
                                    <div className="flex items-center gap-2.5 px-4 py-3 mb-6 rounded-xl bg-red-50 border border-red-100">
                                        <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                                        <p className="text-sm text-red-600">{apiError}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    {step === 1 && <StepOne form={form} isLand={isLand} errors={errors} handleChange={handleChange} toggleFacility={toggleFacility} />}
                                    {step === 2 && <StepTwo form={form} errors={errors} handleChange={handleChange} handleLocationChange={handleLocationChange} />}
                                    {step === 3 && <StepThree form={form} errors={errors} addImages={addImages} removeImage={removeImage} />}

                                    <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-100">
                                        <button type="button" onClick={prev} disabled={step === 1}
                                            className={`flex items-center gap-2 px-5 h-11 rounded-xl border border-gray-200 text-sm font-medium transition-all duration-150
                                                ${step === 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-gray-50 text-gray-700"}`}>
                                            <ChevronLeft size={15} /> Back
                                        </button>
                                        {step < 3 ? (
                                            <button type="button" onClick={next}
                                                className="flex items-center gap-2 px-6 h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-all duration-150">
                                                Continue <ChevronRight size={15} />
                                            </button>
                                        ) : (
                                            <button type="submit" disabled={loading}
                                                className="flex items-center gap-2 px-6 h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed">
                                                {loading
                                                    ? <><Loader2 size={15} className="animate-spin" /> Submitting...</>
                                                    : <><Check size={15} /> Submit Property</>
                                                }
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </>
                        )}
                    </div>

                    <div className="space-y-5">
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_4px_24px_rgba(0,0,0,0.05)] p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-5">Listing Guidelines</h3>
                            <div className="space-y-4">
                                {[
                                    "Use accurate property details and dimensions",
                                    "Upload clear, well-lit images of each room",
                                    "Set a realistic market price for faster results",
                                    "Listings go live after admin verification (24h)",
                                ].map((tip, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="w-5 h-5 mt-0.5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                                            <Check size={10} color="white" strokeWidth={3} />
                                        </div>
                                        <p className="text-sm text-gray-500 leading-6">{tip}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-900 rounded-2xl p-6 relative overflow-hidden">
                            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/[0.03]" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-4">
                                    <Building2 size={16} className="text-gray-400" strokeWidth={1.75} />
                                    <p className="text-xs tracking-[0.15em] text-gray-400 uppercase font-medium">Pro Tip</p>
                                </div>
                                <h3 className="text-[22px] font-semibold text-white leading-tight tracking-tight">Better Listings Get More Views</h3>
                                <p className="mt-3 text-sm leading-7 text-gray-400">
                                    Properties with detailed descriptions, proper pricing and quality images attract genuine buyers up to 3x faster.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                <CreatePropertyBanner />

            </div>

            <SellerVerifyModal
                isOpen={verifyModalOpen}
                onClose={() => setVerifyModalOpen(false)}
            />
        </div>
    )
}

export default PostProperties