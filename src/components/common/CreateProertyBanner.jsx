import { TrendingUp, ShieldCheck, BadgeDollarSign } from "lucide-react"

const items = [
    {
        icon: TrendingUp,
        title: "Sell / Rent Faster",
        desc: "Listings with complete details and quality photos receive 3x more genuine buyer inquiries.",
        tag: "Visibility"
    },
    {
        icon: ShieldCheck,
        title: "Privacy Protected",
        desc: "Your contact details stay secure. We never share your info with unnecessary broker networks.",
        tag: "Security"
    },
    {
        icon: BadgeDollarSign,
        title: "Zero Brokerage",
        desc: "Connect directly with buyers and tenants. Save thousands in unnecessary brokerage fees.",
        tag: "Savings"
    }
]

function CreatePropertyBanner() {
    return (
        <div className="mt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {items.map((item, index) => {
                    const Icon = item.icon
                    return (
                        <div
                            key={index}
                            className="
                                group relative
                                bg-white
                                border border-gray-200
                                rounded-2xl
                                p-6
                                hover:border-gray-300
                                hover:shadow-md
                                transition-all duration-200
                                overflow-hidden
                            "
                        >
                            {/* Subtle background accent */}
                            <div className="
                                absolute top-0 right-0
                                w-24 h-24
                                bg-gray-50
                                rounded-bl-[60px]
                                -z-0
                                group-hover:bg-gray-100
                                transition-colors duration-200
                            " />

                            <div className="relative z-10">

                                {/* Icon + Tag row */}
                                <div className="flex items-start justify-between mb-5">
                                    <div className="
                                        w-11 h-11
                                        rounded-xl
                                        bg-gray-900
                                        flex items-center justify-center
                                    ">
                                        <Icon size={18} color="white" strokeWidth={1.75} />
                                    </div>
                                    <span className="
                                        text-[11px] font-medium
                                        text-gray-400
                                        tracking-wider
                                        uppercase
                                        mt-1
                                    ">
                                        {item.tag}
                                    </span>
                                </div>

                                <h3 className="
                                    text-[16px] font-semibold
                                    text-gray-900
                                    tracking-tight
                                    mb-2
                                ">
                                    {item.title}
                                </h3>

                                <p className="
                                    text-sm text-gray-500
                                    leading-[1.7]
                                ">
                                    {item.desc}
                                </p>

                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default CreatePropertyBanner