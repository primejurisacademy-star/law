import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us | Riya Law Academy - Best LLB, LLM & Judiciary Coaching",
  description:
    "Riya Law Academy offers India's best online coaching for LLB, LLM, Judiciary & UGC NET Law with BNS, BNSS & BSA updated curriculum. Join 10,000+ successful students. Enroll now!",
  keywords: [
    "LLB online coaching",
    "LLM entrance coaching",
    "judiciary coaching India",
    "UGC NET Law coaching",
    "best law academy India",
    "BNS BNSS BSA coaching",
    "online law classes",
    "Riya Law Academy about",
  ],
  openGraph: {
    title: "About Us | Riya Law Academy - Best LLB, LLM & Judiciary Coaching",
    description: "India's premier online destination for LLB, LLM, Judiciary & UGC NET Law coaching. Updated BNS, BNSS & BSA curriculum.",
    url: "https://riyalawacademy.com/about",
    siteName: "Riya Law Academy",
    images: [
      {
        url: "/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Riya Law Academy - Best Online Law Coaching in India",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Riya Law Academy",
    description: "Premier legal education for LLB, LLM, Judiciary & UGC NET Law with BNS, BNSS & BSA.",
    images: ["/og-about.jpg"],
  },
  alternates: {
    canonical: "https://riyalawacademy.com/about",
  },
};

export default function AboutPage() {
  return (
    <>

      {/* ===== SCHEMA MARKUP (SEO) ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Riya Law Academy",
            description:
              "Premier online destination for LLB, LLM, Judiciary & UGC NET Law coaching.",
            url: "https://riyalawacademy.com",
            logo: "https://riyalawacademy.com/logo.png",
            sameAs: [
              "https://www.youtube.com/riyalawacademy",
              "https://www.instagram.com/riyalawacademy",
              "https://www.facebook.com/riyalawacademy",
            ],
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              ratingCount: "1500",
            },
          }),
        }}
      />

      {/* ===== HERO ===== */}
      <section className="bg-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40" />
        
        <div className="relative max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Text */}
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 font-semibold text-xs tracking-widest uppercase rounded-full">
                About Us
              </span>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Welcome to <span className="text-purple-700">Riya Law Academy</span>
              </h1>
              <div className="mt-4 w-16 h-1 bg-purple-600 rounded-full lg:mx-0 mx-auto" />
              <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Your premier online destination for excellence in legal education.
              </p>
              <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                In an era where the legal landscape is evolving rapidly, conventional learning is no longer enough. At Riya Law Academy, we bridge the gap between academic textbooks and deep conceptual clarity. We are dedicated to mentoring the next generation of legal professionals, judges, and scholars through a structured, highly interactive, and result-oriented online platform.
              </p>
              
              
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-purple-100">
                <Image
                  src="/s2.png"
                  alt="Riya Law Academy - India's best online coaching for LLB, LLM and Judiciary"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              {/* Trust Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-xl px-5 py-3 border border-purple-200">
                <p className="text-sm font-bold text-purple-700">⭐ 4.8/5</p>
                <p className="text-xs text-gray-500">1,500+ Reviews</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== CORE EXPERTISE ===== */}
      <section className="bg-white py-20 border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 font-semibold text-xs tracking-widest uppercase rounded-full">
              Our Core Expertise
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-gray-900">
              Our Core Expertise
            </h2>
            <div className="mt-3 w-16 h-1 bg-purple-600 mx-auto rounded-full" />
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              We specialize in comprehensive, end-to-end online preparation tailored specifically for law students and aspirants:
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-2xl border border-purple-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                📚
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">LLB Semesters</h3>
              <p className="mt-2 text-sm font-medium text-purple-600">Comprehensive 10-Semester Support</p>
              <p className="mt-3 text-gray-600 leading-relaxed text-sm">
                From first-year basics to final-year specializations, we cover the entire curriculum with deep conceptual focus.
              </p>
              <div className="mt-4 w-12 h-0.5 bg-purple-300 group-hover:w-16 group-hover:bg-purple-600 transition-all duration-300" />
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-purple-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                ⚖️
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">LLM Semesters &amp; Entrance</h3>
              <p className="mt-2 text-sm font-medium text-purple-600">Advanced Conceptual Tracking</p>
              <p className="mt-3 text-gray-600 leading-relaxed text-sm">
                Advanced conceptual tracking for university semesters and rigorous preparation for LLM entrance examinations.
              </p>
              <div className="mt-4 w-12 h-0.5 bg-purple-300 group-hover:w-16 group-hover:bg-purple-600 transition-all duration-300" />
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-purple-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                🏛️
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">Judiciary &amp; UGC NET (Law)</h3>
              <p className="mt-2 text-sm font-medium text-purple-600">First-Attempt Success</p>
              <p className="mt-3 text-gray-600 leading-relaxed text-sm">
                Highly strategic, updated, and exhaustive coaching designed to help you crack competitive exams on your very first attempt.
              </p>
              <div className="mt-4 w-12 h-0.5 bg-purple-300 group-hover:w-16 group-hover:bg-purple-600 transition-all duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE ===== */}
      <section className="bg-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <span className="inline-block px-4 py-1.5 bg-white text-purple-700 font-semibold text-xs tracking-widest uppercase rounded-full border border-purple-200">
                Why Choose Us
              </span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                Why Choose <span className="text-purple-700">Riya Law Academy</span>?
              </h2>
              <div className="mt-3 w-16 h-1 bg-purple-600 rounded-full" />

              <div className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mt-0.5">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">The "New Law" Edge <span className="text-purple-600 text-sm font-normal">(BNS, BNSS, BSA)</span></h3>
                    <p className="text-gray-600 leading-relaxed mt-1 text-sm">
                      The legal framework has shifted, and so have we! Our entire curriculum is fully updated with the Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS), and Bharatiya Sakshya Adhiniyam (BSA). We ensure you learn the law of today, not yesterday.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mt-0.5">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Concept-First Approach</h3>
                    <p className="text-gray-600 leading-relaxed mt-1 text-sm">
                      We don't believe in rote learning. We simplify complex case laws, articles, and legal sections into easy, digestible concepts with real-world examples.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mt-0.5">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Flexible Online Learning</h3>
                    <p className="text-gray-600 leading-relaxed mt-1 text-sm">
                      Tailored perfectly for university students and working professionals. Access high-quality live classes, recorded backups, and premium study materials anytime, anywhere.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mt-0.5">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Continuous Evaluation</h3>
                    <p className="text-gray-600 leading-relaxed mt-1 text-sm">
                      Regular semester-wise and exam-oriented mock tests to evaluate your progress and build the answer-writing skills required to stand out.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Image (BIGGER) */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-purple-400 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition" />
              <div className="relative overflow-hidden rounded-2xl shadow-xl border border-purple-200">
                <Image
                  src="/s1.jpg"
                  alt="Riya Law Academy - India's best online law coaching for LLB, LLM and Judiciary preparation"
                  width={700}
                  height={500}
                  className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-xl px-6 py-3 border border-purple-200 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-bold">
                  10K+
                </div>
                <div>
                  <p className="text-xs text-gray-500">Students</p>
                  <p className="text-xs font-semibold text-purple-700">Trained</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== VISION ===== */}
      <section className="bg-white py-20 border-t border-purple-100">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 font-semibold text-xs tracking-widest uppercase rounded-full">
            Our Vision
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-gray-900">
            Our Vision
          </h2>
          <div className="mt-3 w-16 h-1 bg-purple-600 mx-auto rounded-full" />

          <div className="mt-10 relative">
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed pt-8">
              At Riya Law Academy, our vision is simple: To make premium, top-tier legal education accessible, affordable, and understandable for every law student.
            </p>
          </div>

          <p className="mt-12 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            We don't just teach the law; we train you to <span className="font-semibold text-purple-700">think like a lawyer</span> and achieve your career dreams—whether it is topping your university semesters, cracking the net, or wearing the judicial robes.
          </p>

          <div className="mt-6">
            <p className="text-lg font-semibold text-purple-700">
              ✦ Your legal career deserves the best foundation. Shape your future with Riya Law Academy. ✦
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-purple-50 px-5 py-2.5 rounded-full border border-purple-200">
              <span className="text-purple-600">🎓</span>
              <span className="text-sm font-medium text-gray-700">Top University Results</span>
            </div>
            <div className="flex items-center gap-2 bg-purple-50 px-5 py-2.5 rounded-full border border-purple-200">
              <span className="text-purple-600">⚖️</span>
              <span className="text-sm font-medium text-gray-700">Judicial Success</span>
            </div>
            <div className="flex items-center gap-2 bg-purple-50 px-5 py-2.5 rounded-full border border-purple-200">
              <span className="text-purple-600">📚</span>
              <span className="text-sm font-medium text-gray-700">UGC NET Qualified</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION (SEO) ===== */}
      <section className="bg-purple-50 py-20 border-t border-purple-100">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 bg-white text-purple-700 font-semibold text-xs tracking-widest uppercase rounded-full border border-purple-200">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-3 w-16 h-1 bg-purple-600 mx-auto rounded-full" />
          </div>

          {/* FAQ Schema */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What courses does Riya Law Academy offer?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "We offer comprehensive coaching for LLB (10 semesters), LLM (entrance & semesters), Judiciary, CLAT PG, AIBE, and UGC NET (Law) with updated BNS, BNSS & BSA curriculum."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is the curriculum updated with new laws?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! Our entire curriculum is fully updated with the new criminal laws - Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS), and Bharatiya Sakshya Adhiniyam (BSA) 2026."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How many students have successfully trained at Riya Law Academy?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "We have trained over 10,000+ students with successful placements in judiciary, top law firms, and university ranks across India."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do you provide online classes for LLB and LLM?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! We provide 100% online live classes with recorded backups, study materials, mock tests, and doubt-clearing sessions for LLB, LLM, Judiciary, and UGC NET (Law)."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is there a free demo class available?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes! We offer free demo classes so you can experience our teaching methodology, faculty expertise, and course structure before enrolling."
                    }
                  }
                ]
              })
            }}
          />

          <div className="mt-10 space-y-4">
            <details className="group border border-purple-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                <span>What courses does Riya Law Academy offer?</span>
                <span className="text-purple-600 group-open:rotate-180 transition text-sm">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                We offer comprehensive coaching for <strong>LLB</strong> (10 semesters), <strong>LLM</strong> (entrance & semesters), <strong>Judiciary</strong>, <strong>CLAT PG</strong>, <strong>AIBE</strong>, and <strong>UGC NET (Law)</strong> with updated BNS, BNSS & BSA curriculum.
              </p>
            </details>

            <details className="group border border-purple-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                <span>Is the curriculum updated with new laws?</span>
                <span className="text-purple-600 group-open:rotate-180 transition text-sm">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                Yes! Our entire curriculum is fully updated with the new criminal laws - <strong>Bharatiya Nyaya Sanhita (BNS)</strong>, <strong>Bharatiya Nagarik Suraksha Sanhita (BNSS)</strong>, and <strong>Bharatiya Sakshya Adhiniyam (BSA)</strong> 2026.
              </p>
            </details>

            <details className="group border border-purple-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                <span>How many students have successfully trained?</span>
                <span className="text-purple-600 group-open:rotate-180 transition text-sm">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                We have trained over <strong>10,000+ students</strong> with successful placements in judiciary, top law firms, and university ranks across India.
              </p>
            </details>

            <details className="group border border-purple-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                <span>Do you provide online classes for LLB and LLM?</span>
                <span className="text-purple-600 group-open:rotate-180 transition text-sm">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                Yes! We provide <strong>100% online live classes</strong> with recorded backups, study materials, mock tests, and doubt-clearing sessions for LLB, LLM, Judiciary, and UGC NET (Law).
              </p>
            </details>

            <details className="group border border-purple-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                <span>Is there a free demo class available?</span>
                <span className="text-purple-600 group-open:rotate-180 transition text-sm">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">
                Yes! We offer <strong>free demo classes</strong> so you can experience our teaching methodology, faculty expertise, and course structure before enrolling.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-white py-20 border-t border-purple-100">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Shape Your Future with <br className="sm:hidden" />
            <span className="text-purple-700">Riya Law Academy</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-purple-600 mx-auto rounded-full" />
          <p className="mt-4 text-lg text-gray-600">
            Join thousands of successful law aspirants who trusted us for their preparation journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/admission"
              className="px-10 py-4 bg-purple-700 text-white font-semibold rounded-full hover:bg-purple-800 transition-all shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
            >
              Admission Now
            </Link>
            <Link
              href="/courses"
              className="px-10 py-4 bg-white text-purple-700 border-2 border-purple-700 font-semibold rounded-full hover:bg-purple-50 transition-all hover:-translate-y-0.5"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}