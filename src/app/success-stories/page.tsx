import Image from "next/image";
import { Star } from "lucide-react";

export default function SuccessStories() {
  const stories = [
    {
      name: "Ananya Sharma",
      role: "Judiciary Rank 12",
      text: "This platform completely changed my preparation strategy. The guidance and mock tests were game-changers.",
      img: "/avatar1.png",
    },
    {
      name: "Rahul Verma",
      role: "CLAT PG Topper",
      text: "Structured content and expert mentorship helped me crack CLAT PG with confidence.",
      img: "/avatar2.png",
    },
    {
      name: "Sneha Gupta",
      role: "Judiciary Rank 35",
      text: "The study material and doubt-solving sessions were extremely helpful throughout my journey.",
      img: "/avatar3.png",
    },
    {
      name: "Arjun Singh",
      role: "LLB Entrance Qualified",
      text: "The mock tests and revision notes gave me the edge I needed.",
      img: "/avatar4.png",
    },
    {
      name: "Priya Das",
      role: "Judiciary Rank 21",
      text: "Highly recommend for anyone serious about judiciary exams!",
      img: "/avatar5.png",
    },
    {
      name: "Karan Mehta",
      role: "CLAT PG AIR 18",
      text: "Clear concepts + consistent practice = success. This platform delivers both.",
      img: "/avatar6.png",
    },
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white">

      {/* background glow */}
      <div className="absolute -top-24 left-0 h-96 w-96 rounded-full bg-violet-300/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
            <Star size={14} />
            Success Stories
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900">
            Voices of Our Toppers
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Real journeys of students who turned dreams into ranks with consistent guidance.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {stories.map((item, index) => (
            <div
              key={index}
              className="group relative p-[1px] rounded-[30px] bg-gradient-to-r from-violet-200 via-fuchsia-200 to-violet-200 hover:from-violet-400 hover:to-fuchsia-400 transition"
            >

              <div className="relative h-full rounded-[30px] bg-white p-8 shadow-lg hover:-translate-y-2 transition">

                {/* quote mark */}
                <div className="absolute top-6 right-6 text-violet-100 text-6xl font-serif">
                  “
                </div>

                {/* user */}
                <div className="flex items-center gap-4">

                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-violet-500 blur-md opacity-30 group-hover:opacity-60 transition" />

                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-4 ring-violet-100">
                      <Image
                        src={item.img}
                        alt={item.name}
                        width={56}
                        height={56}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-violet-600 font-medium">
                      {item.role}
                    </p>
                  </div>

                </div>

                {/* divider */}
                <div className="mt-6 h-[2px] w-14 bg-gradient-to-r from-violet-500 to-fuchsia-400 rounded-full group-hover:w-24 transition-all" />

                {/* text */}
                <p className="mt-6 text-gray-600 leading-relaxed">
                  “{item.text}”
                </p>

                {/* rating */}
                <div className="mt-6 flex items-center gap-2 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                  <span className="text-xs text-gray-400 ml-2">
                    Verified Student
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <h2 className="text-2xl font-bold text-gray-900">
            Join the next success story
          </h2>

          <p className="text-gray-600 mt-2">
            Start your preparation with expert guidance today
          </p>

          <button className="mt-6 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold shadow-xl hover:scale-105 transition">
            Start Learning Now
          </button>
        </div>

      </div>
    </section>
  );
}