import { useState, useEffect, useRef } from "react"
import { X, Building2 } from "lucide-react"
import LoginForm from "../auth/Login.jsx"
import RegisterForm from "../auth/Register.jsx"

function PopUp({ isOpen, onClose, defaultTab = "login" }) {

    const [tab, setTab] = useState(defaultTab)
    const overlayRef = useRef(null)

    useEffect(() => {
        if (isOpen) setTab(defaultTab)
    }, [defaultTab, isOpen])

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : ""
        return () => { document.body.style.overflow = "" }
    }, [isOpen])

    if (!isOpen) return null

    const handleOverlay = (e) => {
        if (e.target === overlayRef.current) onClose()
    }

    return (
        <div
            ref={overlayRef}
            onClick={handleOverlay}
            className="
                fixed inset-0 z-50
                bg-black/50 backdrop-blur-[2px]
                flex items-center justify-center px-4
            "
        >
            <div className="
                w-full max-w-sm
                bg-white rounded-2xl
                shadow-2xl border border-gray-100
                overflow-hidden
            ">

                {/* HEADER */}
                <div className="px-6 pt-6 pb-5 flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                            <Building2 size={15} color="white" strokeWidth={1.75} />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-semibold text-gray-900 leading-tight">
                                {tab === "login" ? "Welcome back" : "Create account"}
                            </h2>
                            <p className="text-xs text-gray-400 mt-0.5">
                                {tab === "login"
                                    ? "Sign in to your account"
                                    : "Join and start posting properties"
                                }
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors mt-0.5"
                    >
                        <X size={13} className="text-gray-500" />
                    </button>
                </div>

                {/* TABS */}
                <div className="px-6 mb-5">
                    <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
                        {[
                            { key: "login", label: "Sign In" },
                            { key: "register", label: "Register" },
                        ].map(({ key, label }) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setTab(key)}
                                className={`
                                    flex-1 py-2 rounded-lg text-sm font-medium
                                    transition-all duration-200
                                    ${tab === key
                                        ? "bg-white text-gray-900 shadow-sm"
                                        : "text-gray-400 hover:text-gray-600"
                                    }
                                `}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* FORMS */}
                <div className="px-6 pb-6">
                    {tab === "login" ? (
                        <LoginForm
                            onSuccess={onClose}
                            onSwitchToRegister={() => setTab("register")}
                        />
                    ) : (
                        <RegisterForm
                            onSuccess={onClose}
                            onSwitchToLogin={() => setTab("login")}
                        />
                    )}
                </div>

            </div>
        </div>
    )
}

export default PopUp