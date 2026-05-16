export default function Unit2Lesson4() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-[#00ffcc] uppercase tracking-wider">Unit 2 • Lesson 04</span>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">Email Notifications & Workflows</h1>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Advanced</span>
        </div>

        <div className="bg-gray-950 p-4 rounded-xl mb-6 border border-gray-800 flex items-center justify-between text-xs">
          <span className="text-gray-400">Lesson Video Stream:</span>
          <a href="https://youtu.be/H7WFkt6J4rs" target="_blank" rel="noreferrer" className="text-[#00ffcc] hover:underline">Watch on YouTube ↗</a>
        </div>

        <div className="space-y-4 text-sm text-gray-300">
          <h3 className="text-lg font-bold text-white">Automated Mail Dispatches</h3>
          <p>Utilize serverless messaging bindings inside the Google Cloud apps environment layer. Trigger real-time loops that execute <code>MailApp.sendEmail()</code> actions whenever users press submit.</p>
        </div>
      </div>
    </div>
  );
}