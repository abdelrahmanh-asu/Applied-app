export default function Unit1Lesson4() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 1 • Lesson 04</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Conditional Logic & Branching</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">Intermediate</span>
        </div>

        {/* Video Link */}
        <div className="bg-gray-950 p-4 rounded-xl mb-6 border border-gray-800 flex items-center justify-between text-xs">
          <span className="text-gray-400">Lesson Video Stream:</span>
          <a href="https://youtu.be/6110yW7ovD4" target="_blank" rel="noreferrer" className="text-[#00ffcc] hover:underline">
            Watch on YouTube ↗
          </a>
        </div>

        {/* Grid Split Content & Live Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          <div className="lg:col-span-5 space-y-6 text-sm text-gray-300">
            <h3 className="text-lg font-bold text-white">What is Section Logic?</h3>
            <p className="leading-relaxed">Conditional paths direct dynamic user flow. Respondents answer a question, and based on their value choice, the platform pushes them automatically to distinct downstream pages.</p>
            
            <div className="bg-gray-900/80 p-4 rounded-xl border border-gray-800 space-y-3">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider text-[#00ffcc]">Step Blueprint</h4>
              <ol className="list-decimal pl-4 space-y-1 text-xs text-gray-400">
                <li>Create distinct target Sections.</li>
                <li>Add a Multiple-Choice field.</li>
                <li>Click the item level options menu (⋮).</li>
                <li>Choose "Go to section based on answer".</li>
              </ol>
            </div>
          </div>

          {/* Interactive Simulated File Error Mockup matching Image 5 */}
          <div className="lg:col-span-7 bg-white text-gray-900 rounded-2xl p-8 flex flex-col justify-center items-center text-center shadow-2xl min-h-[300px]">
            <span className="text-3xl font-bold tracking-tight text-blue-600 self-start mb-6">Google Drive</span>
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-black">Sorry, the file you have requested does not exist.</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">Make sure that you have the correct URL and the file exists on the hosting cluster.</p>
            </div>
            <div className="mt-8 border border-gray-200 bg-gray-50 p-4 rounded-lg text-xs max-w-md">
              <span className="font-bold text-black block mb-1">Get stuff done with Google Drive</span>
              Apps in Google Drive make it easy to create, store and share online documents, spreadsheets, and presentations.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}