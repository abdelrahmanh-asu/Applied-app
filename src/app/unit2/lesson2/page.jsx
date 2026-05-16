export default function Unit2Lesson2() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 2 • Lesson 02</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Field Validation & Regular Expressions</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">Intermediate</span>
        </div>

        <div className="bg-gray-950 p-4 rounded-xl mb-6 border border-gray-800 flex items-center justify-between text-xs">
          <span className="text-gray-400">Lesson Video Stream:</span>
          <a href="https://youtu.be/NLt2NOKG8uc" target="_blank" rel="noreferrer" className="text-[#00ffcc] hover:underline">Watch on YouTube ↗</a>
        </div>

        <div className="space-y-4 text-sm text-gray-300">
          <h3 className="text-lg font-bold text-white">Securing Clean Datasets</h3>
          <p>Prevent corrupted array entries before dispatch events hit your linked server pipeline database systems.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-4 bg-gray-950 rounded-lg border border-gray-800">
              <span className="font-bold text-white text-xs block mb-1">Number Formatting</span>
              Configure constraints verifying strict min/max numerical input limits.
            </div>
            <div className="p-4 bg-gray-950 rounded-lg border border-gray-800">
              <span className="font-bold text-white text-xs block mb-1">Text String Tracking</span>
              Restrict custom inputs by length verification configurations or exact phrase components.
            </div>
            <div className="p-4 bg-gray-950 rounded-lg border border-gray-800">
              <span className="font-bold text-white text-xs block mb-1">Regex (Advanced)</span>
              Verify complex expressions like exact phone formatting configurations or unique student ID cards.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}