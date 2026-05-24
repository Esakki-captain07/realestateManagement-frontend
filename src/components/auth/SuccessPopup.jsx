import { CheckCircle2, X } from "lucide-react"

function SuccessPopup({ isOpen, onClose, title = "Submitted Successfully", message = "Your request has been submitted successfully." }) {

    if (!isOpen) return null
    return (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px] flex items-center justify-center px-4 ">
            <div className=" w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-[popup_.25s_ease]">
                {/* CLOSE */}
                <div className=" flex justify-end p-4 pb-0">
                    <button onClick={onClose} className=" w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                        <X size={14} className="text-gray-500" />
                    </button>
                </div>

                {/* CONTENT */}
                <div className=" px-8 pb-8 flex flex-col items-center text-center">
                    {/* ICON */}

                    <div className=" w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-5
                    ">

                        <div className=" w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center">

                            <CheckCircle2 size={30} className="text-white" strokeWidth={1.8} />
                        </div>

                    </div>

                    {/* TEXT */}

                    <h2 className=" text-2xl font-semibold text-gray-900">
                        {title}
                    </h2>

                    <p className=" text-sm text-gray-400 leading-6 mt-3 max-w-xs">
                        {message}
                    </p>

                    {/* BUTTON */}

                    <button onClick={onClose} className=" mt-7 w-full h-11 rounded-2xl bg-gray-900 text-white text-sm font-medium hover:bg-black transition-all">
                        Done
                    </button>

                </div>

            </div>

        </div>
    )
}

export default SuccessPopup