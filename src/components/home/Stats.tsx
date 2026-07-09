import Link from "next/link";

const courses = [
  {
    title: "Judiciary",
    slug: "judiciary",
    description: "Complete Judiciary preparation program with mock tests, notes & mentorship.",
  },
  {
    title: "CLAT PG",
    slug: "clat-pg",
    description: "Advanced CLAT PG coaching with conceptual clarity & PYQ analysis.",
  },
  {
    title: "LLB Entrance",
    slug: "llb-entrance",
    description: "Structured LLB entrance preparation from basics to advanced level.",
  },
];

export default function CoursesPage() {
  return (
    <section className="relative py-28 bg-gradient-to-b from-white via-violet-50 to-white overflow-hidden">

      {/* background glow */}
      <div className="absolute -top-24 left-0 h-96 w-96 rounded-full bg-violet-300/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="inline-block px-6 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
            Our Programs
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900">
            All Courses
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Choose your path to success with structured law preparation programs designed for top ranks.
          </p>

        </div>

        {/* CARDS */}
        <div className="mt-16 grid md:grid-cols-3 gap-10">

          {courses.map((course) => (
            <div
              key={course.slug}
              className="group relative p-[1px] rounded-[28px] bg-gradient-to-r from-violet-200 via-fuchsia-200 to-violet-200 hover:from-violet-400 hover:to-fuchsia-400 transition"
            >

              <div className="h-full rounded-[28px] bg-white p-8 shadow-lg hover:-translate-y-2 transition">

                {/* badge */}
                <span className="inline-block px-4 py-1 text-xs font-semibold bg-violet-100 text-violet-700 rounded-full">
                  Popular Course
                </span>

                {/* title */}
                <h2 className="mt-5 text-2xl font-bold text-gray-900">
                  {course.title}
                </h2>

                {/* description */}
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {course.description}
                </p>

                {/* CTA */}
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-600 hover:text-violet-800 transition"
                >
                  View Details
                  <span className="group-hover:translate-x-1 transition">→</span>
                </Link>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}