import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "FormMaster - Master Google Forms From Zero",
  description: "Step-by-step video lessons, live examples, and hands-on practice.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between">
        {/* Global Navigation Header */}
        <header className="border-b border-gray-800 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <Link href="/" className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
              Form<span className="text-[#00ffcc]">Master</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
              <Link href="/units" className="hover:text-white transition-colors">Lessons</Link>
              <Link href="/about" className="hover:text-white transition-colors">How It Works</Link>
              <a href="#resources" className="hover:text-white transition-colors">Resources</a>
            </nav>

            <div>
              <a 
                href="https://forms.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#00ffcc] text-[#0b0f19] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#00e6b8] transition-all shadow-[0_0_20px_rgba(0,255,204,0.2)]"
              >
                Open Google Forms ↗
              </a>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="grow">
          {children}
        </main>

        {/* Global Footer */}
        <footer className="border-t border-gray-800 bg-[#070a10] py-8 text-center text-xs text-gray-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© 2026 FormMaster. Built for learners worldwide. Not affiliated with Google.</p>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-gray-300">Home</Link>
              <Link href="/units" className="hover:text-gray-300">Lessons</Link>
              <Link href="/about" className="hover:text-gray-300">About</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}