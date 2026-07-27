import Header from './Header';
import { LANDING_PAGE_IMG } from '../utils/images';
import { NETFLIX_LOGO } from '../utils/images';

const Login = () => {
    return (
        <>
            <Header />
            <div
                style={{ backgroundImage: `url(${LANDING_PAGE_IMG})` }}
                className="relative w-full h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
            >
                {/* NEW: Netflix Dark Overlay Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-[#000000]/60 to-black/80" />

                <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-4 md:px-12 lg:px-24 h-24 bg-gradient-to-b from-black/80 via-black/30 to-transparent">

                    {/* Left Side: Netflix Logo */}
                    <div className="flex items-center">
                        <img
                            src={NETFLIX_LOGO}
                            alt="Netflix Logo"
                            className="w-[92px] md:w-[148px] h-auto object-contain select-none"
                        />
                    </div>

                    {/* Right Side: Language Dropdown & Sign In Button */}
                    <div className="flex items-center gap-3 md:gap-6">

                        {/* Language Dropdown Container */}
                        <div className="relative flex items-center">
                            {/* Custom Globe Icon */}
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute left-2.5 w-4 h-4 text-white pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 018.716 2.253M12 3a9.003 9.003 0 00-8.716 2.253M12 12h.008v.008H12V12zm0 2.25h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM12 9.75h.008v.008H12v-.008zM12 7.5h.008v.008H12V7.5z" />
                            </svg>

                            {/* Select Dropdown Box */}
                            <select className="appearance-none bg-black/40 text-white font-medium text-sm border border-zinc-600 rounded px-8 py-1.5 focus:outline-none focus:ring-1 focus:ring-white cursor-pointer tracking-wide">
                                <option value="en" className="bg-zinc-900 text-white">English</option>
                                <option value="hi" className="bg-zinc-900 text-white">हिन्दी</option>
                            </select>

                            {/* Custom Down Arrow Icon */}
                            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="absolute right-2.5 w-3 h-3 text-white pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </div>

                        {/* Official Netflix Red Sign In Button */}
                        <button className="bg-[#E50914] hover:bg-[#C11119] text-white text-sm font-semibold px-4 py-1.5 rounded transition duration-150 cursor-pointer shadow-sm tracking-wide">
                            Sign In
                        </button>

                    </div>
                </nav>



                {/* Z-index added here to push text safely above the dark overlay */}
                <div className="text-white text-center relative z-10 max-w-4xl px-8 mx-auto select-none">
                    {/* Main Headline - Extra bold, tracking tight, large desktop scale */}
                    <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black tracking-tight leading-[1.15]">
                        Unlimited movies, TV shows, and more
                    </h1>

                    {/* Price Subheading - Clean, semi-bold typography */}
                    <p className="text-lg md:text-xl lg:text-2xl font-medium mt-4 lg:mt-6">
                        Plans start at ₹149. Cancel anytime.
                    </p>

                    {/* Email CTA Text - Normal font weight, nicely spaced above the future input */}
                    <p className="text-base md:text-lg lg:text-[1.25rem] font-normal mt-6 lg:mt-8 max-w-xl mx-auto leading-relaxed">
                        Ready to watch? Enter your email to create or restart your membership.
                    </p>

                    <div className="w-full max-w-3xl mx-auto mt-6 px-4">
                        {/* Form Container - flex-row on desktop, gap-4 separates them cleanly */}
                        <form className="flex flex-col md:flex-row items-stretch justify-center gap-4 w-full">

                            {/* Email Input Field - Spaced out and fully rounded */}
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full md:w-[60%] h-14 md:h-16 px-4 rounded-md border border-zinc-500 bg-black/50 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-white transition"
                                required
                            />

                            {/* Button - Exact text match, spaced apart with matching rounded corners */}
                            <button
                                type="submit"
                                className="w-full md:w-auto flex items-center justify-center gap-2 h-14 md:h-16 px-8 bg-[#E50914] hover:bg-[#C11119] text-white text-lg md:text-xl font-medium rounded-md whitespace-nowrap transition duration-150 cursor-pointer shadow-md"
                            >
                                <span>Try 7 Days for ₹0</span>
                                {/* Right Side: Navigation Chevron Arrow */}
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transform group-hover:translate-x-1 transition duration-150 flex-shrink-0">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>

                        </form>

                        {/* Disclaimer Text */}
                        <p className="text-zinc-300 text-sm md:text-base font-normal mt-5 text-center tracking-wide">
                            New members only. Terms below.
                        </p>
                    </div>

                </div>

            </div>

        </>
    )
}

export default Login