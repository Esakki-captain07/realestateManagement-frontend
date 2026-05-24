import { useState } from "react"
import { X, Phone, User, MessageSquare, CheckCircle2, Loader2 } from "lucide-react"
import api from "../../service/api.js"

const inputCls = `
    w-full h-11 px-4 rounded-xl border border-gray-200 bg-gray-50
    text-gray-900 text-sm placeholder:text-gray-400
    focus:outline-none focus:bg-white focus:border-gray-400
    transition-all duration-150
`

function EnquiryModal({ property, onClose }) {

    const [form,    setForm]    = useState({ name: "", phone: "", message: "" })
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error,   setError]   = useState("")

    const handleChange = (e) =>
        setForm(p => ({ ...p, [e.target.name]: e.target.value }))

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            await api.post("/enquiry/send", {
                propertyId: property._id,
                ...form,
            })
            setSuccess(true)
        } catch (err) {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (

        // backdrop
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={e => e.target === e.currentTarget && onClose()}
        >

            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">

                {/* header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-base font-semibold text-gray-900">Send Enquiry</h2>
                        <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[260px]">
                            {property.title}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* success state */}
                {success ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                            <CheckCircle2 size={30} className="text-green-600" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Enquiry Sent!</h3>
                        <p className="text-sm text-gray-400 mt-2 leading-6">
                            The seller will be notified by email and will contact you shortly.
                        </p>
                        <button
                            onClick={onClose}
                            className="mt-6 px-6 h-10 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors"
                        >
                            Done
                        </button>
                    </div>
                ) : (

                    <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1.5">Your Name</label>
                            <div className="relative">
                                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                <input
                                    name="name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className={`${inputCls} pl-9`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone Number</label>
                            <div className="relative">
                                <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                <input
                                    name="phone"
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                    className={`${inputCls} pl-9`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1.5">Message</label>
                            <div className="relative">
                                <MessageSquare size={14} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
                                <textarea
                                    name="message"
                                    placeholder="I'm interested in this property. Please contact me."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={3}
                                    className={`${inputCls} pl-9 h-auto py-3 resize-none`}
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-xs text-red-500">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-11 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                        >
                            {loading
                                ? <><Loader2 size={15} className="animate-spin" /> Sending...</>
                                : "Send Enquiry"
                            }
                        </button>

                        <p className="text-xs text-gray-400 text-center">
                            The seller will receive your details via email.
                        </p>

                    </form>
                )}

            </div>

        </div>
    )
}

export default EnquiryModal