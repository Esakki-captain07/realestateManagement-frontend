import { useState } from "react"
import { X, Building2, Phone, CreditCard, Loader2, AlertCircle, Clock } from "lucide-react"
import api from "../../service/api.js"

const fieldCls = (err) => `
    w-full h-11 rounded-xl border bg-[#f9fafb] text-gray-900 text-sm
    placeholder:text-gray-400 px-4
    focus:outline-none focus:bg-white focus:ring-2 transition-all duration-150
    ${err ? "border-red-300 focus:ring-red-500/10" : "border-gray-200 focus:ring-gray-900/10 focus:border-gray-400"}
`

function validate({ companyName, panNo, userPhone }) {
    const e = {}
    if (!companyName.trim())
        e.companyName = "Company name is required"
    if (!panNo.trim())
        e.panNo = "PAN number is required"
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panNo.toUpperCase()))
        e.panNo = "Enter a valid PAN (e.g. ABCDE1234F)"
    if (!userPhone.trim())
        e.userPhone = "Phone number is required"
    else if (!/^\d{10}$/.test(userPhone))
        e.userPhone = "Enter a valid 10-digit number"
    return e
}

function ErrorMsg({ msg }) {
    if (!msg) return null
    return (
        <p className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} /> {msg}
        </p>
    )
}

function SellerVerifyModal({ isOpen, onClose }) {

    const [form,      setForm]      = useState({ companyName: "", panNo: "", userPhone: "" })
    const [errors,    setErrors]    = useState({})
    const [apiError,  setApiError]  = useState("")
    const [loading,   setLoading]   = useState(false)
    const [submitted, setSubmitted] = useState(false)

    if (!isOpen) return null

    const handleChange = (field) => (e) => {
        setForm(p => ({ ...p, [field]: e.target.value }))
        setErrors(p => ({ ...p, [field]: undefined }))
        setApiError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate(form)
        if (Object.keys(errs).length) return setErrors(errs)

        setLoading(true)
        try {
            await api.post("/users/update_user", {
                companyName: form.companyName,
                panNo:       form.panNo.toUpperCase(),
                userPhone:   form.userPhone,
            })
            setSubmitted(true)
        } catch (err) {
            setApiError(err.response?.data?.message || "Submission failed. Try again.")
        } finally {
            setLoading(false)
        }
    }

    const handleOverlay = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    return (
        <div
            onClick={handleOverlay}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center px-4"
        >
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">

                <div className="px-6 pt-6 pb-5 flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
                            <Building2 size={15} color="white" strokeWidth={1.75} />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-semibold text-gray-900 leading-tight">
                                Seller Verification
                            </h2>
                            <p className="text-xs text-gray-400 mt-0.5">One-time setup to list properties</p>
                        </div>
                    </div>
                    <button onClick={onClose}
                        className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                        <X size={13} className="text-gray-500" />
                    </button>
                </div>

                <div className="px-6 pb-6">

                    {submitted ? (
                        <div className="flex flex-col items-center text-center py-8">
                            <div className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center mb-4">
                                <Clock size={24} color="white" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-base font-semibold text-gray-900">Verification Submitted</h3>
                            <p className="text-sm text-gray-400 mt-2 max-w-xs leading-6">
                                Your details are under review. Once admin approves,
                                you can start listing properties immediately.
                            </p>
                            <div className="mt-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100 w-full text-left">
                                <p className="text-xs text-amber-700 font-medium">Usually takes 24–48 hours</p>
                                <p className="text-xs text-amber-600 mt-0.5">We'll notify you once your account is approved.</p>
                            </div>
                            <button onClick={onClose}
                                className="mt-5 h-10 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all w-full">
                                Got it
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div className="px-4 py-3 rounded-xl bg-blue-50 border border-blue-100">
                                <p className="text-xs text-blue-700 font-medium">Why do we verify sellers?</p>
                                <p className="text-xs text-blue-600 mt-0.5">
                                    To keep listings genuine and protect buyers from fraudulent properties.
                                </p>
                            </div>

                            {apiError && (
                                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-100">
                                    <AlertCircle size={13} className="text-red-500 flex-shrink-0" />
                                    <p className="text-xs text-red-600">{apiError}</p>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                                    Company / Agency Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. ABC Realty Pvt Ltd"
                                    value={form.companyName}
                                    onChange={handleChange("companyName")}
                                    className={fieldCls(errors.companyName)}
                                />
                                <ErrorMsg msg={errors.companyName} />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                                    PAN Number
                                </label>
                                <div className="relative">
                                    <CreditCard size={13} strokeWidth={1.75}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    <input
                                        type="text"
                                        placeholder="ABCDE1234F"
                                        value={form.panNo}
                                        onChange={handleChange("panNo")}
                                        maxLength={10}
                                        className={`${fieldCls(errors.panNo)} pl-9 uppercase tracking-widest`}
                                    />
                                </div>
                                <ErrorMsg msg={errors.panNo} />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                                    Phone Number
                                </label>
                                <div className="relative">
                                    <Phone size={13} strokeWidth={1.75}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    <input
                                        type="tel"
                                        placeholder="10-digit mobile number"
                                        value={form.userPhone}
                                        onChange={handleChange("userPhone")}
                                        maxLength={10}
                                        className={`${fieldCls(errors.userPhone)} pl-9`}
                                    />
                                </div>
                                <ErrorMsg msg={errors.userPhone} />
                            </div>

                            <button type="submit" disabled={loading}
                                className="w-full h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1">
                                {loading
                                    ? <><Loader2 size={14} className="animate-spin" /> Submitting...</>
                                    : "Submit for Verification"
                                }
                            </button>

                        </form>
                    )}

                </div>

            </div>
        </div>
    )
}

export default SellerVerifyModal