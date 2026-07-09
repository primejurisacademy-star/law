import Link from "next/link";
import { Clock, FileText, Trophy, ArrowRight } from "lucide-react";

const tests = [
  {
    title: "Judiciary",
    desc: "Comprehensive mock test covering the complete Judiciary Examination syllabus with real exam pattern questions.",
    questions: "10 Questions",
    time: "15 Minutes",
    level: "Hard",
    slug: "judiciary",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "UGC NET",
    desc: "Practice mock test based on the latest UGC NET Law syllabus and examination pattern.",
    questions: "10 Questions",
    time: "15 Minutes",
    level: "Moderate",
    slug: "ugc-net",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LLM Entrance",
    desc: "Mock test designed according to the latest LLM Entrance examination pattern and syllabus.",
    questions: "10 Questions",
    time: "15 Minutes",
    level: "Moderate",
    slug: "llm-entrance",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop",
  },
];
export default function MockTest() {
  return (
    <section className="relative py-10 bg-gradient-to-b from-white via-violet-50 to-white overflow-hidden">

      {/* background glow */}
      <div className="absolute -top-24 left-0 h-96 w-96 rounded-full bg-violet-300/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
            <Trophy size={14} />
            Free Mock Tests
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900">
            Practice Like Real Exam
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Take free mock tests designed by expert faculty and improve your exam performance.
          </p>

        </div>

        {/* CARDS */}
        <div className="mt-16 grid md:grid-cols-3 gap-10">

          {tests.map((test) => (
            <div
              key={test.slug}
              className="group relative p-[1px] rounded-[28px] bg-gradient-to-r from-violet-200 via-fuchsia-200 to-violet-200 hover:from-violet-400 hover:to-fuchsia-400 transition"
            >

              <div className="h-full rounded-[28px] bg-white p-8 shadow-lg hover:-translate-y-2 transition">
           
           {/* badge */}
                <span className="inline-block px-4 py-1 text-xs font-semibold bg-violet-100 text-violet-700 rounded-full">
                  FREE
                </span>

          {/* title */}
                <h2 className="mt-5 text-2xl font-bold text-gray-900">
                  {test.title}
                </h2>


                {/* description */}
                <p className="mt-3 text-gray-600">
                  {test.desc}
                </p>

                {/* info */}
                <div className="mt-6 space-y-3 text-sm text-gray-600">

                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-violet-600" />
                    {test.questions}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-violet-600" />
                    {test.time}
                  </div>

                  <div className="flex items-center gap-2">
                    <Trophy size={16} className="text-violet-600" />
                    Level: {test.level}
                  </div>

                </div>

                {/* CTA */}
                <
                  Link href={`/mocktest/${test.slug}/start`}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-600 hover:text-violet-800 transition"
                >
                  Start Test
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                </Link>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

