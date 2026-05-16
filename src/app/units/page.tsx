import Link from "next/link";

interface Lesson {
  slug: string;
  title: string;
  desc: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
}

interface Unit {
  id: number;
  title: string;
  lessons: Lesson[];
}

export default function UnitsPage() {
  const curriculum: Unit[] = [
    {
      id: 1,
      title: "Unit 1: Essential Foundations",
      lessons: [
        { slug: "/unit1/lesson1", title: "Introduction to Google Forms", desc: "Navigate the interface, understand form types, and create your very first form from scratch.", level: "Beginner", duration: "7 min" },
        { slug: "/unit1/lesson2", title: "Question Types Explained", desc: "Explore every question type available and learn when to use each for maximum clarity.", level: "Beginner", duration: "8 min" },
        { slug: "/unit1/lesson3", title: "Themes & Branding", desc: "Customize colors, fonts, and header images so your form matches your brand identity.", level: "Beginner", duration: "6 min" },
        { slug: "/unit1/lesson4", title: "Conditional Logic & Branching", desc: "Guide respondents through different paths based on their answers using section logic.", level: "Intermediate", duration: "9 min" }
      ]
    },
    {
      id: 2,
      title: "Unit 2: Advanced Integrations & Automation",
      lessons: [
        { slug: "/unit2/lesson1", title: "Linking Forms with Sheets", desc: "Store and analyze responses automatically using direct data row streaming.", level: "Intermediate", duration: "8 min" },
        { slug: "/unit2/lesson2", title: "Field Validation & Regex", desc: "Ensure users enter pristine information through dynamic character filters.", level: "Intermediate", duration: "8 min" },
        { slug: "/unit2/lesson3", title: "Dropdown Lists from Spreadsheet", desc: "Inject programmatic architecture into selections via custom automated Google Apps Scripts.", level: "Advanced", duration: "7 min" },
        { slug: "/unit2/lesson4", title: "Email Notifications & Workflows", desc: "Build confirmation loops and trigger structural hooks immediately upon response dispatch.", level: "Advanced", duration: "7 min" }
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#00ffcc]">Course Syllabus</span>
        <h2 className="text-4xl font-black text-white mt-1">Learn at Your Own Pace</h2>
      </div>

      <div className="space-y-16">
        {curriculum.map((unit) => (
          <div key={unit.id} className="space-y-6">
            <h3 className="text-xl font-bold text-gray-300 border-b border-gray-800 pb-2">{unit.title}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {unit.lessons.map((lesson, idx) => (
                <div key={idx} className="bg-gray-900/40 border border-gray-800/80 rounded-xl p-5 flex flex-col justify-between hover:border-gray-700/80 transition-all group">
                  <div>
                    {/* Video Thumbnail Placeholder */}
                    <div className="bg-gray-950 aspect-video rounded-lg mb-4 flex items-center justify-center relative overflow-hidden border border-gray-800">
                      <div className="w-10 h-10 rounded-full bg-[#00ffcc]/10 text-[#00ffcc] flex items-center justify-center group-hover:scale-110 transition-transform">
                        ▶
                      </div>
                    </div>

                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Lesson 0{idx + 1}</span>
                    <h4 className="text-base font-bold text-white mt-1 group-hover:text-[#00ffcc] transition-colors">{lesson.title}</h4>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-3 leading-relaxed">{lesson.desc}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-gray-800/60 flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      lesson.level === 'Beginner' ? 'bg-blue-500/10 text-blue-400' :
                      lesson.level === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-purple-500/10 text-purple-400'
                    }`}>
                      {lesson.level}
                    </span>
                    <span className="text-[11px] text-gray-500 flex items-center gap-1">
                      ⏱️ {lesson.duration}
                    </span>
                  </div>

                  <Link href={lesson.slug} className="absolute inset-0 z-10 opacity-0">View Lesson</Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 