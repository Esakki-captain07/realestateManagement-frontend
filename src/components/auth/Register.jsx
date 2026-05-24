import { useState } from "react"
import { useDispatch } from "react-redux"
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, Loader2 } from "lucide-react"
import api from "../../service/api.js"
import { setUser } from "../../redux/slices/authSlice.js"

const fieldCls = (err) => `
    w-full h-11 rounded-xl border bg-[#f9fafb] text-gray-900 text-sm
    placeholder:text-gray-400 pl-9 pr-4
    focus:outline-none focus:bg-white focus:ring-2 transition-all duration-150
    ${err
        ? "border-red-300 focus:ring-red-500/10"
        : "border-gray-200 focus:ring-gray-900/10 focus:border-gray-400"
    }
`

function FieldWrap({ icon: Icon, error, children }) {
    return (
        <div>
            <div className="relative">
                <Icon
                    size={14} strokeWidth={1.75}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                {children}
            </div>
            {error && (
                <p className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
                    <AlertCircle size={11} /> {error}
                </p>
            )}
        </div>
    )
}

function validate({ userName, userEmail, userPassword, confirm }) {
    const e = {}
    if (!userName.trim())                      e.userName     = "Name is required"
    if (!userEmail.trim())                     e.userEmail    = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(userEmail))  e.userEmail    = "Enter a valid userEmail"
    if (!userPassword)                          e.userPassword = "Password is required"
    else if (userPassword.length < 6)           e.userPassword = "Minimum 6 characters"
    if (userPassword !== confirm)               e.confirm  = "Passwords do not match"
    return e
}

function RegisterForm({ onSuccess, onSwitchToLogin }) {

    const dispatch = useDispatch()

    const [form, setForm] = useState({
        userName: "", userEmail: "", userPassword: "", confirm: ""
    })
    const [errors,   setErrors]   = useState({})
    const [apiError, setApiError] = useState("")
    const [loading,  setLoading]  = useState(false)
    const [showPwd,  setShowPwd]  = useState(false)
    const [showCfm,  setShowCfm]  = useState(false)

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
            const { data } = await api.post("/users/create", {
                userName:     form.userName,
                userEmail:    form.userEmail,
                userPassword: form.userPassword,
            })
            dispatch(setUser({ user: data.user, token: data.token }))
            onSuccess?.()
        } catch (err) {
            setApiError(err.response?.data?.message || "Registration failed. Try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3.5">

            {/* api error */}
            {apiError && (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-100">
                    <AlertCircle size={13} className="text-red-500 flex-shrink-0" />
                    <p className="text-xs text-red-600">{apiError}</p>
                </div>
            )}

            {/* userName */}
            <FieldWrap icon={User} error={errors.userName}>
                <input
                    type="text"
                    name="userName"
                    placeholder="Full userName"
                    value={form.userName}
                    onChange={handleChange("userName")}
                    className={fieldCls(errors.userName)}
                />
            </FieldWrap>

            {/* userEmail */}
            <FieldWrap icon={Mail} error={errors.userEmail}>
                <input
                    type="email"
                    name="userEmail"
                    placeholder="Email address"
                    value={form.userEmail}
                    onChange={handleChange("userEmail")}
                    className={fieldCls(errors.userEmail)}
                />
            </FieldWrap>

            {/* userPassword */}
            <FieldWrap icon={Lock} error={errors.userPassword}>
                <input
                    type={showPwd ? "text" : "password"}
                    placeholder="Password (min 6 characters)"
                    name="userPassword"
                    value={form.userPassword}
                    onChange={handleChange("userPassword")}
                    className={`${fieldCls(errors.userPassword)} pr-10`}
                />
                <button
                    type="button"
                    onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
            </FieldWrap>

            {/* confirm */}
            <FieldWrap icon={Lock} error={errors.confirm}>
                <input
                    type={showCfm ? "text" : "password"}
                    placeholder="Confirm userPassword"
                    name="confirm"
                    value={form.confirm}
                    onChange={handleChange("confirm")}
                    className={`${fieldCls(errors.confirm)} pr-10`}
                />
                <button
                    type="button"
                    onClick={() => setShowCfm(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    {showCfm ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
            </FieldWrap>

            {/* submit */}
            <button
                type="submit"
                disabled={loading}
                className="
                    w-full h-11 rounded-xl
                    bg-gray-900 text-white text-sm font-medium
                    hover:bg-black transition-all duration-150
                    disabled:opacity-60 disabled:cursor-not-allowed
                    flex items-center justify-center gap-2 mt-1
                "
            >
                {loading
                    ? <><Loader2 size={14} className="animate-spin" /> Creating account...</>
                    : "Create Account"
                }
            </button>

            {/* switch */}
            <p className="text-center text-xs text-gray-400 pt-1">
                Already have an account?{" "}
                <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="text-gray-900 font-semibold hover:underline"
                >
                    Sign in
                </button>
            </p>

        </form>
    )
}

export default RegisterForm