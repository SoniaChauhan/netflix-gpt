const Header = () => {
    return (
        <div className="w-full bg-gradient-to-r from-[#5c32bf] via-[#5c32bf] to-[#e50914] border-b border-white/10 sticky top-0 z-50">
            <button className="w-full text-center py-3.5 px-6 text-white hover:opacity-95 text-sm md:text-base font-medium tracking-wide transition duration-150 flex items-center justify-center gap-3 cursor-pointer group">

                {/* Left Side: Netflix Gift Box Icon */}
                <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 md:w-6 md:h-6 text-white flex-shrink-0 animate-pulse"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    role="img"
                >
                    <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M8.39 1A3.4 3.4 0 0 0 5 4.39v.11q0 .82.34 1.5H4a2 2 0 0 0-2 2v2a2 2 0 0 0 1 1.73V20c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8.27A2 2 0 0 0 22 10V8a2 2 0 0 0-2-2h-1.34q.33-.68.34-1.5v-.11a3.39 3.39 0 0 0-6.53-1.26L12 4.3l-.47-1.18A3.4 3.4 0 0 0 8.39 1M12 8h8v2H4V8zm5-3.5c0 .83-.67 1.5-1.5 1.5h-2.02l.85-2.13A1.39 1.39 0 0 1 17 4.4zM10.52 6l-.85-2.13A1.39 1.39 0 0 0 7 4.4v.11C7 5.33 7.67 6 8.5 6zM5 20v-8h6v8zm8 0h6v-8h-6z"
                        clipRule="evenodd"
                    ></path>
                </svg>

                {/* Center: Banner Text */}
                <span className="tracking-wide">
                    New to Netflix? <span className="font-bold text-white">Try 7 days for ₹0.</span>
                </span>

            </button>
        </div>



    )
}

export default Header