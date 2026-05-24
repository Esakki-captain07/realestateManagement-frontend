import { useState } from "react"

import {
    Phone,
    MapPin,
    Send,
    MessageSquare
} from "lucide-react"

import api
from "../../service/api.js"

import SuccessPopup
from "../auth/SuccessPopup.jsx"

const contactInfo = [

    {
        icon: Phone,

        label: "Phone",

        value: "+91 98400 12345",

        sub: "Mon–Sat, 9am to 6pm"
    },

    {
        icon: MessageSquare,

        label: "Support",

        value: "24/7 Customer Support",

        sub: "We respond quickly to enquiries"
    },

    {
        icon: MapPin,

        label: "Office",

        value: "Anna Salai, Chennai",

        sub: "Tamil Nadu, India — 600002"
    },
]

const fieldCls = `

    w-full h-11 px-4
    rounded-xl border border-gray-200
    bg-[#f9fafb]

    text-gray-900 text-sm
    placeholder:text-gray-400

    focus:outline-none
    focus:bg-white
    focus:border-gray-400
    focus:ring-2
    focus:ring-gray-900/10

    transition-all duration-150
`

function Contact() {

    const [form, setForm] = useState({

        name: "",

        subject: "",

        message: ""
    })

    const [loading, setLoading]
        = useState(false)

    const [successOpen, setSuccessOpen]
        = useState(false)

    const handleChange = (field) => (e) =>

        setForm(p => ({

            ...p,

            [field]: e.target.value
        }))

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            setLoading(true)

            const res = await api.post(

                "/common/create_contact",

                form
            )

            if (res.data.success) {

                setSuccessOpen(true)
            }

        } catch (error) {

            console.log(error)

        } finally {

            setLoading(false)
        }
    }

    return (

        <div className="
            min-h-screen
            bg-[#f6f8fc]
        ">

            {/* HEADER */}

            <div className="
                bg-gray-900
                px-20 py-20
            ">

                <p className="
                    text-xs
                    tracking-[0.2em]
                    text-gray-400
                    uppercase
                    mb-3
                ">
                    Get In Touch
                </p>

                <h1 className="
                    text-4xl
                    font-semibold
                    text-white
                    leading-tight
                ">
                    We're here to help
                </h1>

                <p className="
                    text-gray-400
                    mt-4
                    max-w-md
                    leading-7
                    text-sm
                ">
                    Have a question about a
                    property or need help with
                    your account?

                    Reach out and our team
                    will get back to you soon.
                </p>

            </div>

            {/* CONTENT */}

            <div className="
                px-20 py-16
                grid grid-cols-1
                lg:grid-cols-3
                gap-10
            ">

                {/* INFO */}

                <div className="space-y-4">

                    {
                        contactInfo.map(({

                            icon: Icon,

                            label,

                            value,

                            sub

                        }) => (

                            <div

                                key={label}

                                className="
                                    bg-white
                                    border border-gray-100
                                    rounded-2xl
                                    p-5
                                    flex items-start gap-4
                                "
                            >

                                <div className="
                                    w-10 h-10
                                    rounded-xl
                                    bg-blue-50
                                    flex items-center
                                    justify-center
                                    flex-shrink-0
                                ">

                                    <Icon

                                        size={17}

                                        className="
                                            text-blue-600
                                        "

                                        strokeWidth={1.75}
                                    />

                                </div>

                                <div>

                                    <p className="
                                        text-xs
                                        text-gray-400
                                        mb-0.5
                                    ">
                                        {label}
                                    </p>

                                    <p className="
                                        text-sm
                                        font-semibold
                                        text-gray-900
                                    ">
                                        {value}
                                    </p>

                                    <p className="
                                        text-xs
                                        text-gray-400
                                        mt-0.5
                                    ">
                                        {sub}
                                    </p>

                                </div>

                            </div>
                        ))
                    }

                </div>

                {/* FORM */}

                <div className="
                    lg:col-span-2
                    bg-white
                    border border-gray-100
                    rounded-2xl
                    p-8
                ">

                    <form

                        onSubmit={handleSubmit}

                        className="space-y-4"
                    >

                        <h2 className="
                            text-lg
                            font-semibold
                            text-gray-900
                            mb-6
                        ">
                            Send us a message
                        </h2>

                        {/* NAME */}

                        <div>

                            <label className="
                                block text-xs
                                font-medium
                                text-gray-500
                                mb-1.5
                            ">
                                Name
                            </label>

                            <input

                                type="text"

                                placeholder="Your name"

                                value={form.name}

                                onChange={
                                    handleChange("name")
                                }

                                required

                                className={fieldCls}
                            />

                        </div>

                        {/* SUBJECT */}

                        <div>

                            <label className="
                                block text-xs
                                font-medium
                                text-gray-500
                                mb-1.5
                            ">
                                Subject
                            </label>

                            <input

                                type="text"

                                placeholder="
                                    What is this about?
                                "

                                value={form.subject}

                                onChange={
                                    handleChange("subject")
                                }

                                required

                                className={fieldCls}
                            />

                        </div>

                        {/* MESSAGE */}

                        <div>

                            <label className="
                                block text-xs
                                font-medium
                                text-gray-500
                                mb-1.5
                            ">
                                Message
                            </label>

                            <textarea

                                placeholder="
                                    Write your message here...
                                "

                                value={form.message}

                                onChange={
                                    handleChange("message")
                                }

                                required

                                rows={6}

                                className={`
                                    ${fieldCls}
                                    h-auto
                                    py-3
                                    resize-none
                                `}
                            />

                        </div>

                        {/* BUTTON */}

                        <button

                            type="submit"

                            disabled={loading}

                            className="
                                flex items-center gap-2
                                px-6 h-11
                                rounded-xl
                                bg-gray-900
                                text-white
                                text-sm font-medium
                                hover:bg-black
                                transition-all duration-150
                                disabled:opacity-60
                            "
                        >

                            {
                                loading

                                    ? "Sending..."

                                    : (

                                        <>
                                            <Send size={14} />

                                            Send Message
                                        </>
                                    )
                            }

                        </button>

                    </form>

                </div>

            </div>

            {/* SUCCESS POPUP */}

            <SuccessPopup

                isOpen={successOpen}

                onClose={() => {

                    setSuccessOpen(false)

                    setForm({

                        name: "",

                        subject: "",

                        message: ""
                    })
                }}

                title="Message Sent"

                message="We received your message and our support team will contact you shortly."
            />

        </div>
    )
}

export default Contact