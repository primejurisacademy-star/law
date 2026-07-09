import Link from "next/link";
import {
  FaBookOpen,
  FaUserGraduate,
  FaAward,
  FaChalkboardTeacher,
} from "react-icons/fa";

const items = [
  {
    title: "Expert Faculty for Law Coaching",
    description:
      "Learn from experienced judges, senior advocates and top law educators for LLB, LLM and Judiciary preparation.",
    icon: <FaChalkboardTeacher />,
    link: "/about",
  },
  {
    title: "Updated Study Materials for LLB & LLM",
    description:
      "Latest syllabus as per BNS, BNSS, BSA with premium notes, mock tests and current affairs.",
    icon: <FaBookOpen />,
    link: "/courses",
  },
  {
    title: "High Success Rate in Judiciary & CLAT PG",
    description:
      "Thousands of successful selections in Judiciary, CLAT PG, AIBE and LLB Entrance exams.",
    icon: <FaAward />,
    link: "/success-stories",
  },
  {
    title: "5000+ Happy Law Students Across India",
    description:
      "Trusted by students across India for quality online law coaching and legal education.",
    icon: <FaUserGraduate />,
    link: "/testimonials",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white py-10">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Riya Law Academy",
            description:
              "Best online law coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law) in India.",
            url: "https://riyalawacademy.com",
          }),
        }}
      />

      {/* Background */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-violet-200 blur-[120px] opacity-40"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-200 blur-[120px] opacity-40"></div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Why Choose Riya Law Academy for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Online Law Coaching?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-600 leading-8">
            As India's best online law coaching institute, we provide updated 
            legal education, concept-based learning, and flexible online classes. 
            Whether you're preparing for <strong>LLB</strong>, <strong>LLM</strong>,{" "}
            <strong>Judiciary</strong>, or <strong>UGC NET (Law)</strong>, our 
            expert faculty ensures concept clarity and exam success.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className="group rounded-[30px] border border-violet-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:border-violet-300 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-violet-600 to-purple-600 text-3xl text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                {item.icon}
              </div>

              {/* Title - H3 with keywords */}
              <h3 className="text-center text-xl font-bold text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-center leading-7 text-gray-600">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}