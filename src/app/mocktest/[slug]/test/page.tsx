"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";

type Question = {
  q: string;
  options: string[];
  answer: number;
};

/* ===========================
   Question Bank
=========================== */

const questionBank: Record<string, Question[]> = {
  judiciary: [
    {
      q: "Which Article guarantees Right to Life?",
      options: ["Article 19", "Article 20", "Article 21", "Article 22"],
      answer: 2,
    },
    {
      q: "Who is the head of the Indian Judiciary?",
      options: [
        "Prime Minister",
        "Chief Justice of India",
        "President",
        "Governor",
      ],
      answer: 1,
    },
    {
      q: "How many Fundamental Rights are currently in the Constitution?",
      options: ["5", "6", "7", "8"],
      answer: 1,
    },
    {
      q: "Which court is the highest court in India?",
      options: [
        "District Court",
        "High Court",
        "Supreme Court",
        "Session Court",
      ],
      answer: 2,
    },
    {
      q: "Article 32 deals with?",
      options: [
        "Right to Constitutional Remedies",
        "Fundamental Duties",
        "Citizenship",
        "Emergency",
      ],
      answer: 0,
    },
    {
      q: "Who appoints the Chief Justice of India?",
      options: [
        "President",
        "Prime Minister",
        "Governor",
        "Parliament",
      ],
      answer: 0,
    },
    {
      q: "The Supreme Court is situated in?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      answer: 1,
    },
    {
      q: "Which Article abolishes Untouchability?",
      options: ["Article 14", "Article 17", "Article 19", "Article 21"],
      answer: 1,
    },
    {
      q: "The Constitution of India came into force on?",
      options: [
        "15 August 1947",
        "26 January 1950",
        "26 November 1949",
        "2 October 1950",
      ],
      answer: 1,
    },
    {
      q: "Judicial Review means?",
      options: [
        "Review of laws by Courts",
        "Review by Parliament",
        "Review by President",
        "Review by Governor",
      ],
      answer: 0,
    },
  ],

  "ugc-net": [
    {
      q: "UGC NET is conducted for?",
      options: [
        "Assistant Professor Eligibility",
        "SSC",
        "UPSC",
        "Judiciary",
      ],
      answer: 0,
    },
    {
      q: "UGC stands for?",
      options: [
        "University Grants Commission",
        "Union Grants Council",
        "University General Council",
        "None",
      ],
      answer: 0,
    },
    {
      q: "NET examination is conducted by?",
      options: ["CBSE", "NTA", "UPSC", "UGC"],
      answer: 1,
    },
    {
      q: "Minimum qualification for UGC NET is?",
      options: [
        "Bachelor Degree",
        "Master Degree",
        "Class 12",
        "Diploma",
      ],
      answer: 1,
    },
    {
      q: "Paper I of UGC NET is common for?",
      options: [
        "All Subjects",
        "Law Only",
        "Science Only",
        "Commerce Only",
      ],
      answer: 0,
    },
    {
      q: "Paper II is based on?",
      options: [
        "Teaching Aptitude",
        "General Knowledge",
        "Selected Subject",
        "English",
      ],
      answer: 2,
    },
    {
      q: "UGC NET is conducted in which mode?",
      options: [
        "Offline",
        "Online CBT",
        "Interview",
        "Descriptive",
      ],
      answer: 1,
    },
    {
      q: "UGC NET qualification is valid for?",
      options: [
        "Assistant Professor",
        "Judge",
        "IAS",
        "Advocate License",
      ],
      answer: 0,
    },
    {
      q: "Which organization conducts UGC NET?",
      options: [
        "NTA",
        "Bar Council",
        "State PSC",
        "SSC",
      ],
      answer: 0,
    },
    {
      q: "UGC NET Law subject code is?",
      options: ["58", "59", "60", "61"],
      answer: 1,
    },
  ],

  "llm-entrance": [
    {
      q: "LLM stands for?",
      options: [
        "Master of Laws",
        "Master of Legal Management",
        "Legal Law Master",
        "None",
      ],
      answer: 0,
    },
    {
      q: "CLAT PG is mainly for?",
      options: [
        "LLB Admission",
        "LLM Admission",
        "Judiciary",
        "UPSC",
      ],
      answer: 1,
    },
    {
      q: "LLM is pursued after completing?",
      options: ["LLB", "BA", "MBA", "B.Com"],
      answer: 0,
    },
    {
      q: "The duration of LLM is generally?",
      options: [
        "1 Year",
        "2 Years",
        "3 Years",
        "4 Years",
      ],
      answer: 0,
    },
    {
      q: "CLAT PG tests mainly?",
      options: [
        "Legal Knowledge",
        "Mathematics",
        "Biology",
        "Physics",
      ],
      answer: 0,
    },
    {
      q: "Bar Council of India regulates?",
      options: [
        "Legal Profession",
        "Medical Profession",
        "Engineering",
        "Banking",
      ],
      answer: 0,
    },
    {
      q: "IPC stands for?",
      options: [
        "Indian Penal Code",
        "Indian Police Code",
        "Internal Penal Code",
        "None",
      ],
      answer: 0,
    },
    {
      q: "Constitutional Law is a subject of?",
      options: [
        "Law",
        "Engineering",
        "Medical Science",
        "Economics",
      ],
      answer: 0,
    },
    {
      q: "LLM admission is generally based on?",
      options: [
        "Entrance Examination",
        "Lottery",
        "Sports",
        "Interview Only",
      ],
      answer: 0,
    },
    {
      q: "Which of these is a postgraduate law degree?",
      options: ["LLM", "LLB", "BA LLB", "BBA LLB"],
      answer: 0,
    },
  ],
};
export default function TestPage() {
  const params = useParams();
  const slug = params.slug as string;

  const questions = useMemo(() => {
    return questionBank[slug] || [];
  }, [slug]);

  const total = questions.length;

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [time, setTime] = useState(900); // 15 minutes
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const submittingRef = useRef(false);

  /* ===========================
     Score
  =========================== */

  const score = questions.reduce((acc, question, index) => {
    return selected[index] === question.answer ? acc + 1 : acc;
  }, 0);

  /* ===========================
     Select Option
  =========================== */

  const handleSelect = (optionIndex: number) => {
    const updated = [...selected];
    updated[current] = optionIndex;
    setSelected(updated);
  };

  /* ===========================
     Timer Format
  =========================== */

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  /* ===========================
     Submit Test
  =========================== */

  const handleSubmit = async () => {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);

    try {
      const testUser = JSON.parse(
        localStorage.getItem("testUser") || "{}"
      );

      const response = await fetch(
        "http://localhost:5000/api/mock-test/submit",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            registrationId: testUser.registrationId,
            score,
            totalQuestions: total,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submit Failed");
      }

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Unable to submit test.");
    } finally {
      setLoading(false);
    }
  };

  /* ===========================
     Timer
  =========================== */

  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  /* ===========================
     Invalid Slug
  =========================== */

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-red-600">
        Invalid Mock Test
      </div>
    );
  }
  /* ===========================
   RESULT PAGE
=========================== */

if (submitted) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-flex rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            Test Result
          </span>

          <h1 className="mt-5 text-4xl font-bold text-gray-900">
            Your Score: {score}/{total}
          </h1>

          <p className="mt-3 text-gray-600">
            Thank you for attempting this mock test.
          </p>

          <div className="mt-6 flex justify-center">
            <div
              className={`rounded-full px-6 py-3 font-semibold text-lg ${
                score >= total * 0.6
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {score >= total * 0.6 ? "✅ Passed" : "❌ Needs Improvement"}
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          {questions.map((question, index) => {
            const isCorrect = selected[index] === question.answer;

            return (
              <div
                key={index}
                className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Q{index + 1}. {question.q}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isCorrect
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {isCorrect ? "Correct" : "Wrong"}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const isUserAnswer =
                      selected[index] === optionIndex;

                    const isCorrectAnswer =
                      question.answer === optionIndex;

                    return (
                      <div
                        key={optionIndex}
                        className={`rounded-xl border p-4 ${
                          isCorrectAnswer
                            ? "border-green-500 bg-green-50"
                            : isUserAnswer
                            ? "border-red-500 bg-red-50"
                            : "border-gray-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>

                          {isCorrectAnswer && (
                            <span className="text-green-600 font-semibold">
                              ✓ Correct
                            </span>
                          )}

                          {!isCorrectAnswer && isUserAnswer && (
                            <span className="text-red-600 font-semibold">
                              ✗ Your Answer
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selected[index] === undefined && (
                  <p className="mt-4 text-sm text-orange-600 font-medium">
                    You did not answer this question.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
/* ===========================
   TEST PAGE
=========================== */

return (
  <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white min-h-screen py-20">
    {/* Background Blur */}
    <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-violet-200 blur-[120px] opacity-40" />
    <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-200 blur-[120px] opacity-40" />

    <div className="relative max-w-6xl mx-auto px-6">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="inline-flex rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
          Mock Test
        </span>

        <h1 className="mt-5 text-4xl font-bold text-gray-900">
          Question {current + 1} of {total}
        </h1>

        <p className="mt-3 text-red-600 font-bold text-xl">
          ⏳ {formatTime()}
        </p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-violet-600 transition-all duration-300"
            style={{
              width: `${((current + 1) / total) * 100}%`,
            }}
          />
        </div>

        <div className="mt-2 text-right text-sm text-gray-500">
          {current + 1}/{total}
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-[30px] border border-violet-100 bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-gray-900 leading-relaxed">
          Q{current + 1}. {questions[current].q}
        </h2>

        <div className="mt-8 grid gap-4">
          {questions[current].options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSelect(index)}
              className={`w-full rounded-2xl border p-5 text-left transition-all duration-200

                ${
                  selected[current] === index
                    ? "border-violet-600 bg-violet-50 shadow-md"
                    : "border-gray-200 hover:border-violet-300 hover:bg-violet-50/40 hover:-translate-y-1"
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border font-semibold

                    ${
                      selected[current] === index
                        ? "border-violet-600 bg-violet-600 text-white"
                        : "border-gray-300"
                    }
                  `}
                >
                  {String.fromCharCode(65 + index)}
                </div>

                <span className="text-lg">{option}</span>
              </div>
            </button>
          ))}
        </div>
                {/* Navigation Buttons */}
        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            disabled={current === 0}
            onClick={() => setCurrent((prev) => prev - 1)}
            className="rounded-full bg-gray-100 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          {current < total - 1 ? (
            <button
              type="button"
              onClick={() => setCurrent((prev) => prev + 1)}
              className="rounded-full bg-violet-600 px-8 py-3 font-medium text-white transition hover:bg-violet-700"
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              disabled={loading}
              onClick={handleSubmit}
              className="rounded-full bg-green-600 px-8 py-3 font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Test"}
            </button>
          )}
        </div>
      </div>
    </div>
  </section>
);
}