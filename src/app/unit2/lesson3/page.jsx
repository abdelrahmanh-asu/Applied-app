export default function Unit2Lesson3() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 2 • Lesson 03</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Dropdown Lists from Spreadsheet</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Advanced</span>
        </div>

        <div className="bg-gray-950 p-4 rounded-xl mb-6 border border-gray-800 flex items-center justify-between text-xs">
          <span className="text-gray-400">Lesson Video Stream:</span>
          <a href="https://youtu.be/o3AL7ASI_cA" target="_blank" rel="noreferrer" className="text-[#00ffcc] hover:underline">Watch on YouTube ↗</a>
        </div>

        <div className="space-y-4 text-sm text-gray-300">
          <h3 className="text-lg font-bold text-white">Dynamic Apps Script Population</h3>
          <p>Avoid editing forms manually whenever catalog variables update. Write an automated execution thread script that reads data rows straight from an inventory spreadsheet directly into list items.</p>
        </div>
      </div>
    </div>
  );
}