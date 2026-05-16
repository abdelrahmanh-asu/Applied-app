export default function Unit1Lesson2() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 1 • Lesson 02</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Question Types Explained</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Beginner</span>
        </div>

        <div className="bg-black aspect-video rounded-xl mb-8 flex items-center justify-center border border-gray-800">
          <p className="text-gray-500 text-sm">Video Lesson Player Platform Placeholder</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Understanding Fields</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Selecting correct field types ensures clean response collection. Choose short-answers for names, multi-choice for single choice filters, and checkboxes when allowing multiple options.
          </p>
        </div>
      </div>
    </div>
  );
}