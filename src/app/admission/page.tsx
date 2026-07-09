"use client";

import { useState } from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCity,
  FaGlobe,
  FaMapMarkerAlt,
  FaBook,
  FaGraduationCap,
  FaUniversity,
} from "react-icons/fa";
import { BookOpen } from "lucide-react";
export default function Admission() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const formData = {
  full_name: (form.elements.namedItem("name") as HTMLInputElement).value,
  phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
  email: (form.elements.namedItem("email") as HTMLInputElement).value,
  city: (form.elements.namedItem("city") as HTMLInputElement).value,
  state: (form.elements.namedItem("state") as HTMLInputElement).value,
  country: (form.elements.namedItem("country") as HTMLInputElement).value,
  university: (form.elements.namedItem("university") as HTMLInputElement).value,
  course: (form.elements.namedItem("course") as HTMLSelectElement).value,
  semester: (form.elements.namedItem("semester") as HTMLSelectElement).value,
};

    try {
      const res = await fetch("http://localhost:5000/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Application Submitted Successfully");
        form.reset();
      } else {
        alert(data.message || "Submission Failed");
      }
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10 lg:py-10">

      {/* background glow */}
      <div className="absolute -top-32 -left-20 h-[520px] w-[520px] rounded-full bg-violet-300/25 blur-[170px]" />
      <div className="absolute bottom-0 right-0 h-[520px] w-[520px] rounded-full bg-fuchsia-300/25 blur-[170px]" />

      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-6 py-2 text-sm font-semibold text-violet-700">
            Admission Open 2026
          </span>
          <h1 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Start Your Law Career Journey
          </h1>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Join Judiciary, UGC NET & LLM Entrance coaching with expert mentorship.
          </p>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">

          {/* LEFT IMAGE */}
          <div className="relative rounded-[32px] overflow-hidden shadow-2xl min-h-[720px]">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
              alt="Admission"
              className="h-full w-full object-cover scale-105 hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 flex flex-col justify-end p-10">
              <h2 className="text-white text-3xl font-bold">
                Learn. Practice. Succeed.
              </h2>

              <p className="text-white/80 mt-3 text-sm">
                Structured classes, mock tests & expert guidance.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/15 text-white text-xs">
                  Expert Faculty
                </span>
                <span className="px-4 py-2 rounded-full bg-white/15 text-white text-xs">
                  Live Classes
                </span>
                <span className="px-4 py-2 rounded-full bg-white/15 text-white text-xs">
                  Mock Tests
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-[32px] border border-violet-100 bg-white/70 backdrop-blur-2xl p-10 shadow-2xl">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* PERSONAL DETAILS */}
              <div className="rounded-2xl bg-violet-50 border border-violet-100 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FaUser className="text-violet-600" />
                  Personal Details
                </div>

                <Input icon={<FaUser />} name="name" placeholder="Full Name" />
                <Input icon={<FaPhone className="rotate-90" />} name="phone" placeholder="Phone Number" />
                <Input icon={<FaEnvelope />} name="email" placeholder="Email Address (optional)" required={false} />
              </div>

              {/* LOCATION DETAILS */}
              <div className="rounded-2xl bg-violet-50 border border-violet-100 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FaMapMarkerAlt className="text-violet-600" />
                  Location Details
                </div>

                <Input icon={<FaCity />} name="city" placeholder="City" />
                <Input icon={<FaGlobe />} name="state" placeholder="State" />
                <Input icon={<FaGlobe />} name="country" placeholder="Country" />
              </div>

              {/* ACADEMIC DETAILS */}
              <div className="rounded-2xl bg-violet-50 border border-violet-100 p-5 space-y-3">

                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FaGraduationCap className="text-violet-600" />
                  Academic Details
                </div>

                {/* COURSE */}
                <div className="relative">
                  <FaBook className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-600" />
                  <select
                    name="course"
                    className="w-full rounded-2xl border border-gray-200 bg-white px-12 py-4 outline-none focus:border-violet-500"
                  >
                    <option value="">Select Course</option>
                    <option>LLB</option>
                    <option>LLM</option>
                    <option>Judiciary</option>
                    <option>UGC NET</option>
                    <option>LLM Entrance</option>
                  </select>
                </div>

                {/* UNIVERSITY */}
                <Input
                  icon={<FaUniversity />}
                  name="university"
                  placeholder="University Name"
                />

                {/* SEMESTER */}
                <div className="relative">
                   <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <select
                    name="semester"
                    className="w-full rounded-2xl border border-gray-200 bg-white px-12 py-4 outline-none focus:border-violet-500"
                  >
                    <option value="">Select Semester</option>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <option key={i} value={i + 1}>
                        Semester {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-white font-semibold shadow-xl transition hover:-translate-y-1 hover:shadow-2xl disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

/* INPUT COMPONENT */
function Input({
  icon,
  name,
  placeholder,
  required = true,
}: {
  icon: React.ReactNode;
  name: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500">
        {icon}
      </span>

      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-gray-200 bg-white px-12 py-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 transition"
      />
    </div>
  );
}