import { ShieldCheck, MapPin, Headphones, Lock } from 'lucide-react'

const badges = [
  {
    icon: <ShieldCheck size={28} className="text-blue-600" />,
    title: "Verified Properties",
    desc: "All listings are verified for your safety"
  },
  {
    icon: <MapPin size={28} className="text-green-600" />,
    title: "Top Locations",
    desc: "Best properties in prime locations"
  },
  {
    icon: <Headphones size={28} className="text-purple-600" />,
    title: "Trusted Support",
    desc: "We're here to help you 24/7"
  },
  {
    icon: <Lock size={28} className="text-orange-500" />,
    title: "Secure Process",
    desc: "Smooth and safe deal experience"
  }
]

function Badges() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-20 py-10 border-b border-gray-100">
      {badges.map((badge, i) => (
        <div key={i} className="flex items-start gap-4">

          {/* Icon Box */}
          <div className="p-3 rounded-xl bg-gray-50 shrink-0">
            {badge.icon}
          </div>

          {/* Text */}
          <div>
            <h4 className="font-semibold text-gray-800 text-sm">
              {badge.title}
            </h4>
            <p className="text-gray-500 text-xs mt-1 leading-relaxed">
              {badge.desc}
            </p>
          </div>

        </div>
      ))}
    </div>
  )
}

export default Badges