import { Users, Star, Building2, ThumbsUp } from "lucide-react"

const stats = [
    { icon: Building2, value: "12,000+", label: "Properties Listed"  },
    { icon: Users,     value: "8,500+",  label: "Happy Customers"    },
    { icon: Star,      value: "4.8",     label: "Average Rating"     },
    { icon: ThumbsUp,  value: "98%",     label: "Satisfaction Rate"  },
]

const reviews = [
    {
        name: "Arun Kumar",
        location: "Chennai",
        rating: 5,
        text: "Found my dream apartment within a week. The process was smooth and completely hassle-free.",
        avatar: "AK"
    },
    {
        name: "Priya Sharma",
        location: "Bangalore",
        rating: 5,
        text: "Sold my property at the best price. Zero brokerage saved me a lot of money.",
        avatar: "PS"
    },
    {
        name: "Rahul Mehta",
        location: "Mumbai",
        rating: 4,
        text: "Very genuine listings. No spam calls, no fake prices. Highly recommended.",
        avatar: "RM"
    },
]

function AboutUs() {
    return (
        <div className="bg-white">

            {/* Hero */}
            <div className="bg-gray-900 px-6 md:px-20 py-12 md:py-20">
                <p className="text-xs tracking-[0.2em] text-gray-400 uppercase mb-3">Who We Are</p>
                <h1 className="text-4xl font-semibold text-white leading-tight max-w-xl">
                    Making Property Buying Simple and Transparent
                </h1>
                <p className="text-gray-400 mt-4 max-w-lg leading-7 text-sm">
                    Estate Management connects buyers, sellers, and renters directly —
                    no middlemen, no hidden charges, no wasted time.
                </p>
            </div>

            {/* Stats */}
            <div className="px-6 md:px-20 py-12 md:py-16 border-b border-gray-100">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map(({ icon: Icon, value, label }) => (
                        <div key={label} className="flex flex-col items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <Icon size={18} className="text-blue-600" strokeWidth={1.75} />
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{value}</p>
                            <p className="text-sm text-gray-400">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Our Story */}
            <div className="px-6 md:px-20 py-12 md:py-16 border-b border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-xs tracking-[0.2em] text-blue-600 uppercase font-semibold mb-3">Our Story</p>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4 leading-snug">
                            Started with one goal — honest real estate
                        </h2>
                        <p className="text-gray-500 text-sm leading-7">
                            We started in 2020 after seeing how broken the property market was.
                            Buyers were paying broker fees for basic information. Sellers couldn't
                            reach the right audience. Renters were dealing with fake listings daily.
                        </p>
                        <p className="text-gray-500 text-sm leading-7 mt-4">
                            So we built a platform where property owners post directly,
                            buyers get full transparency, and nobody pays unnecessary commissions.
                        </p>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100">
                        <p className="text-5xl font-bold text-gray-900">4+</p>
                        <p className="text-gray-400 text-sm mt-2">Years of trusted service</p>
                        <div className="h-px bg-gray-200 my-6" />
                        <p className="text-5xl font-bold text-gray-900">15+</p>
                        <p className="text-gray-400 text-sm mt-2">Cities across India</p>
                    </div>
                </div>
            </div>

            {/* Happy Customers */}
            <div className="px-6 md:px-20 py-12 md:py-16">
                <p className="text-xs tracking-[0.2em] text-blue-600 uppercase font-semibold mb-3">Reviews</p>
                <h2 className="text-2xl font-semibold text-gray-900 mb-10">What our customers say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviews.map((r) => (
                        <div key={r.name} className="border border-gray-100 rounded-2xl p-6">
                            <div className="flex items-center gap-1 mb-4">
                                {Array.from({ length: r.rating }).map((_, i) => (
                                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-sm text-gray-600 leading-7 mb-5">"{r.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                                    {r.avatar}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{r.name}</p>
                                    <p className="text-xs text-gray-400">{r.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default AboutUs