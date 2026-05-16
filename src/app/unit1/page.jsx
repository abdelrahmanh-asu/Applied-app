import Link from "next/link";

export default function Unit1Dashboard() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-center">
      <h1 className="text-3xl font-black text-white">Unit 1: Core Fundamentals</h1>
      <p className="text-gray-400 mt-2">Get up and running with forms, themes, and basic conditional paths.</p>
      <div className="mt-8">
        <Link href="/units" className="text-[#00ffcc] text-sm font-semibold hover:underline">← Return to Dashboard</Link>
      </div>
    </div>
  );
}