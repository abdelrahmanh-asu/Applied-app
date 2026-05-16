export default function AboutPage() {
  const steps = [
    { id: 1, title: "Go to Google Forms", desc: "Visit forms.google.com and sign in with your Google account. Click the + button to start a blank form." },
    { id: 2, title: "Add Your Questions", desc: "Use the + icon to add questions. Choose from short answer, multiple choice, checkboxes, file upload, and more." },
    { id: 3, title: "Customize the Theme", desc: "Click the palette icon to set colors, fonts, and a header image that matches your brand or topic." },
    { id: 4, title: "Preview & Test", desc: "Hit the eye icon to preview your form as a respondent. Fill it in yourself to check all questions work." },
    { id: 5, title: "Share & Collect Responses", desc: "Click Send to share via link, email, or embed code. Watch responses roll in from the Responses tab." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-left mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#00ffcc]">How It Works</span>
        <h2 className="text-3xl md:text-5xl font-black text-white mt-2">Build Your First Form <br />in 5 Steps</h2>
        <p className="text-gray-400 mt-4 max-w-xl">Follow this path to go from zero to a fully functional, shareable Google Form.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Interactive List */}
        <div className="lg:col-span-5 space-y-8">
          {steps.map((step) => (
            <div key={step.id} className="flex gap-4 group">
              <div className="w-8 h-8 rounded-full bg-[#00ffcc]/10 text-[#00ffcc] flex items-center justify-center font-bold text-sm shrink-0 border border-[#00ffcc]/20 group-hover:bg-[#00ffcc] group-hover:text-[#0b0f19] transition-all">
                {step.id}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#00ffcc]">{step.title}</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Dynamic Decorative Mockup */}
        <div className="lg:col-span-7 bg-gray-900/40 border border-gray-800 rounded-2xl p-8 aspect-video flex flex-col justify-center items-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-linear-to-tr from-[#00ffcc]/5 to-transparent opacity-50"></div>
          <div className="w-16 h-16 rounded-full bg-gray-800/80 flex items-center justify-center mb-4 border border-gray-700 text-2xl group-hover:scale-110 transition-transform">
            📝
          </div>
          <h4 className="text-xl font-bold text-white">Interactive Digital Workspace</h4>
          <p className="text-xs text-gray-500 max-w-sm mt-2">
            Combine simple fields with advanced validation logic to collect immaculate data effortlessly.
          </p>
        </div>
      </div>
    </div>
  );
}