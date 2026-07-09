"use client";

import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  BookOpen,
  Building,
} from "lucide-react";

export default function StartTestPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const examMap: Record<string, string> = {
  judiciary: "Judiciary",
  "ugc-net": "UGC NET",
  "llm-entrance": "LLM Entrance",
};

const examType = examMap[slug] || "";
const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    university: "",
    course: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStart = async (e: React.FormEvent) => {
  e.preventDefault();

  const { fullName, phone, email } = form;

  if (!fullName || !phone || !email) {
    alert("Full Name, Phone & Email required");
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(
  "http://localhost:5000/api/mock-test/register",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...form,
      examType,
    }),
  }
);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration Failed");
    }
localStorage.setItem(
  "testUser",
  JSON.stringify({
    ...form,
    examType,
    registrationId: data.registrationId,
  })
);
    router.push(`/mocktest/${slug}/test`);
  } catch (error: any) {
    alert(error.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};
  const testTitle =
    slug?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) ||
    "Mock Test";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10 lg:py-10">

      {/* Glow BG */}
      <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-violet-300/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-300/20 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-violet-100 px-6 py-2 text-sm font-semibold text-violet-700">
            Mock Test Registration
          </span>

          <h1 className="mt-6 text-4xl font-bold text-gray-900 md:text-5xl">
            {testTitle}
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Fill your details to start the test instantly
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-10 lg:grid-cols-2 items-stretch">

          {/* LEFT IMAGE SIDE */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[500px]">

            <img
              src= "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop"
              className="h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10 flex flex-col justify-end p-8">

              <h2 className="text-white text-2xl font-bold">
                Crack Your Exam with Confidence
              </h2>

              <p className="text-white/80 mt-2 text-sm">
              Prepare Smarter with Daily Mock Tests for Judiciary, UGC NET & LLM Entrance
              </p>

              <div className="mt-5 flex gap-3">
                <span className="px-4 py-2 rounded-full bg-white/20 text-white text-xs">
                  Real Exam Pattern
                </span>

                <span className="px-4 py-2 rounded-full bg-white/20 text-white text-xs">
                  Instant Result
                </span>
              </div>

            </div>
          </div>

          {/* RIGHT FORM SIDE */}
          <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-2xl">

            <form onSubmit={handleStart} className="space-y-6">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="h-14 w-full rounded-xl border border-gray-200 pl-12 pr-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="h-14 w-full rounded-xl border border-gray-200 pl-12 pr-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="h-14 w-full rounded-xl border border-gray-200 pl-12 pr-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* University  */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                 University
                </label>

                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <input
                    name="university"
                    value={form.university}
                    onChange={handleChange}
                    placeholder="Your university name"
                    className="h-14 w-full rounded-xl border border-gray-200 pl-12 pr-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              {/* Course */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Course
                </label>

                <div className="relative">
                  <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    className="h-14 w-full rounded-xl border border-gray-200 pl-12 pr-4 bg-white outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  >
                    <option value="">Select Course</option>
                    <option value="LLB">LLB</option>
                    <option value="LLM">LLM</option>
                    <option value="LLM Entrance">LLM Entrance</option>
                    <option value="Judiciary">Judiciary</option>
                    <option value="UGC NET">UGC NET</option>
                  </select>
                </div>
              </div>

              {/* BUTTON */}
             <button
  type="submit"
  disabled={loading}
  className="w-full h-14 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-lg transition hover:-translate-y-1 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? "Submitting..." : "Start Test"}
</button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}