export default function Unit1Lesson1() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 1 • Lesson 01</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Introduction to Google Forms</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Beginner</span>
        </div>

        {/* Video Frame */}
        <div className="bg-black aspect-video rounded-xl mb-8 flex items-center justify-center border border-gray-800">
          <p className="text-gray-500 text-sm">Video Lesson Player Platform Placeholder</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
          <h3 className="text-lg font-bold text-white">What is Google Forms?</h3>
          <p className="text-sm leading-relaxed">Google Forms is a completely free cloud service that lets you gather information via structured web surveys and custom multi-page questionnaires seamlessly.</p>
          
          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide mt-4">Common Implementation Frameworks:</h4>
          <ul className="list-disc pl-5 text-sm space-y-2">
            <li>Student academic quizzes & diagnostics</li>
            <li>Event registration forms</li>
            <li>Operational loop feedback forms</li>
          </ul>
        </div>
      </div>
    </div>
  );
}