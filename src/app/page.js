import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative isolate overflow-hidden bg-[#0b0f19]">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-800/60 px-4 py-1.5 text-xs font-medium text-gray-300 border border-gray-700/50">
          🎓 Free Course – No Sign-up Needed
        </span>
        
        <h1 className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Master <span className="text-transparent bg-clip-text bg-linear-to-r from-[#00ffcc] to-[#00bfff]">Google Forms</span> <br />
          From Zero
        </h1>
        
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Step-by-step video lessons, live examples, and hands-on practice. Build surveys, quizzes, and data pipelines — all inside Google Forms.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link 
            href="/units" 
            className="bg-[#00ffcc] text-[#0b0f19] px-8 py-4 rounded-full text-base font-bold hover:bg-[#00e6b8] transition-all shadow-[0_0_30px_rgba(0,255,204,0.3)]"
          >
            Start Learning →
          </Link>
          <Link 
            href="/unit1/lesson4" 
            className="bg-gray-900 text-white border border-gray-800 px-8 py-4 rounded-full text-base font-medium hover:bg-gray-800 transition-all"
          >
            Try a Live Form
          </Link>
        </div>

        {/* Quick Metrics */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-gray-800/60 pt-10">
          <div>
            <p className="text-3xl md:text-4xl font-black text-white">8</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-1">Video Lessons</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black text-[#00ffcc]">100%</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-1">Free</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black text-white">45 min</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-1">Total Runtime</p>
          </div>
        </div>
      </div>
    </div>
  );
}