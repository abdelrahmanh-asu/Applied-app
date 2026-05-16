import Link from "next/link";

export default function Unit2Dashboard() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-center">
      <h1 className="text-3xl font-black text-white">Unit 2: Automation & Scripts</h1>
      <p className="text-gray-400 mt-2">Connect spreadsheets, run regular expressions, and write custom Google Apps Script extensions.</p>
      <div className="mt-8">
        <Link href="/units" className="text-[#00ffcc] text-sm font-semibold hover:underline">← Return to Dashboard</Link>
      </div>
    </div>
  );
}