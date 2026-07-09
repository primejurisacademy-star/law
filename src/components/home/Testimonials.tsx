import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ananya Roy",
    course: "Judiciary Coaching",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop",
    review:
      "The online coaching and mock tests helped me crack the judiciary examination with confidence. The guidance from expert law faculty was exceptional throughout my LLB and Judiciary preparation.",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    course: "CLAT PG Coaching",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop",
    review:
      "Excellent faculty and updated study materials for LLM entrance preparation. The structured approach of this online law coaching made my CLAT PG preparation smooth and effective.",
    rating: 5,
  },
  {
    name: "Priya Das",
    course: "LLB Entrance Coaching",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500&auto=format&fit=crop",
    review:
      "The classes were structured and easy to understand. Every concept was explained clearly with practical examples, making this the best online law coaching for LLB entrance.",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    course: "LLM Online Coaching",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=500&auto=format&fit=crop",
    review:
      "The LLM online coaching was comprehensive. The faculty's expertise in Constitutional Law and Jurisprudence helped me secure top rank in my university exam.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    course: "AIBE Coaching",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500&auto=format&fit=crop",
    review:
      "AIBE preparation became easy with Riya Law Academy's online coaching. The mock tests and study materials are updated as per the latest pattern.",
    rating: 5,
  },
  {
    name: "Dr. Meera Nair",
    course: "UGC NET Law",
    image:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=500&auto=format&fit=crop",
    review:
      "UGC NET (Law) preparation requires deep conceptual clarity. The online classes and guidance from expert faculty helped me clear both Paper I and II with ease.",
    rating: 5,
  },
];

export default function Testimonials() {
  // Aggregate rating calculation
  const totalRating = testimonials.reduce((acc, curr) => acc + curr.rating, 0);
  const avgRating = (totalRating / testimonials.length).toFixed(1);

  return (
    <section className="relative py-10 overflow-hidden bg-gradient-to-b from-white via-purple-50 to-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "Riya Law Academy",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": avgRating,
              "reviewCount": testimonials.length,
              "bestRating": "5"
            },
            "review": testimonials.map((item) => ({
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": item.name
              },
              "reviewBody": item.review,
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": item.rating,
                "bestRating": "5"
              },
              "about": {
                "@type": "Course",
                "name": item.course
              }
            }))
          })
        }}
      />

      {/* Background glow */}
      <div className="absolute -top-24 left-0 h-80 w-80 rounded-full bg-purple-300/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-300/30 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-6 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">
            Testimonials
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
            What Our Students Say About{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Online Law Coaching
            </span>
          </h2>

          <p className="mt-5 text-gray-600 text-lg">
            Thousands of law aspirants have achieved success in <strong>LLB</strong>,{" "}
            <strong>LLM</strong>, <strong>Judiciary</strong>, and <strong>CLAT PG</strong>{" "}
            through our best online law coaching, expert mentorship, structured 
            preparation, and personal guidance.
          </p>

          {/* Aggregate Rating Display */}
          <div className="mt-4 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-yellow-500"
                  fill="currentColor"
                />
              ))}
            </div>
            <span className="font-bold text-gray-900">{avgRating}/5</span>
            <span className="text-gray-500">({testimonials.length} Reviews)</span>
          </div>
        </div>

        {/* CARDS */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative p-[1px] rounded-[30px] bg-gradient-to-r from-purple-200 via-fuchsia-200 to-purple-200 hover:from-purple-400 hover:to-fuchsia-400 transition"
            >
              {/* Inner card */}
              <div className="relative h-full rounded-[30px] bg-white p-8 shadow-lg transition-all duration-500 group-hover:-translate-y-2">
                {/* Quote */}
                <Quote className="absolute right-6 top-6 text-purple-100" size={60} />

                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < item.rating ? "text-yellow-500" : "text-gray-200"}
                      fill={i < item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-6 text-gray-600 leading-relaxed">
                  “{item.review}”
                </p>

                {/* User */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-purple-100">
                    <Image
                      src={item.image}
                      alt={`${item.name} - ${item.course} student review`}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-purple-600 font-medium">
                      {item.course}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}