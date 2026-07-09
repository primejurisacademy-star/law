"use client";

import { useState } from "react";
import axios from "axios";
import { MapPin, Phone, Mail, Clock, User, Send } from "lucide-react";
import { FaGlobe } from "react-icons/fa";

type FormDataType = {
  full_name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
};

// Course Options
const courseOptions = [
  { value: "", label: "Select Course" },
  { value: "LLB", label: "LLB" },
  { value: "LLM", label: "LLM" },
  { value: "LLM Entrance", label: "LLM Entrance" },
  { value: "Judiciary", label: "Judiciary" },
  { value: "CLAT PG", label: "CLAT PG" },
  { value: "UGC NET (Law)", label: "UGC NET (Law)" },
];

export default function ContactForm() {
  const [formData, setFormData] = useState<FormDataType>({
    full_name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.full_name || !formData.phone || !formData.course) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        formData
      );

      alert("Message sent successfully ✅");

      setFormData({
        full_name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
    } catch (err: any) {
      console.error(err);
      const message =
        err?.response?.data?.message ||
        "Something went wrong ❌ Please try again.";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10 lg:py-10">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "Riya Law Academy",
            "description": "Best online law coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law) in India.",
            "url": "https://riyalawacademy.com",
            "telephone": "+91-XXXXXXXXXX",
            "email": "support@riyalawacademy.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Kolkata",
              "addressRegion": "West Bengal",
              "addressCountry": "India"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-XXXXXXXXXX",
              "contactType": "Admissions",
              "availableLanguage": ["English", "Bengali"]
            },
            "openingHours": ["Mon-Sat 09:00-19:00", "Sun 10:00-14:00"]
          })
        }}
      />

      {/* Background Glow */}
      <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-violet-300/20 blur-[160px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-300/20 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* HEADER */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-violet-100 px-6 py-2 text-sm font-semibold text-violet-700">
            Contact Us
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 md:text-5xl">
            Contact Us for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Online Law Coaching
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Get expert guidance for <strong>Judiciary coaching</strong>,{" "}
            <strong>CLAT PG</strong>, <strong>LLB Entrance</strong>,{" "}
            <strong>LLM preparation</strong>, and <strong>UGC NET (Law)</strong>. 
            Our team is here to support your legal education journey.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[440px_minmax(0,1fr)]">
          {/* LEFT SIDE - Contact Info */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Contact Information
              </h3>

              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Office Address</p>
                    <p className="text-sm text-gray-600 mt-1 leading-6">
                      Kolkata, West Bengal, India
                      <br />
                      <span className="text-xs text-violet-600">
                        Online Law Coaching Available Across India
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <a
                      href="tel:+91XXXXXXXXXX"
                      className="text-sm text-gray-600 mt-1 hover:text-violet-600 transition block"
                    >
                      +91 XXXXX XXXXX
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a
                      href="mailto:support@riyalawacademy.com"
                      className="text-sm text-gray-600 mt-1 break-all hover:text-violet-600 transition block"
                    >
                      support@riyalawacademy.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <FaGlobe size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Platform</p>
                    <a
                      href="https://riyalawacademy.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-600 mt-1 break-all hover:text-violet-600 transition block"
                    >
                      www.riyalawacademy.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Clock size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Working Hours
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-700 font-medium">Mon - Sat</span>
                  <span className="text-gray-600">9:00 AM - 7:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Sunday</span>
                  <span className="text-gray-600">10:00 AM - 2:00 PM</span>
                </div>

                <div className="mt-6 rounded-2xl bg-violet-50 p-4 text-violet-700 text-sm">
                  ⏰ Usually replies within 2 hours during working time.
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Form */}
          <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-2xl">
            <h3 className="text-3xl font-bold text-gray-900">
              Send Message
            </h3>

            <p className="mt-3 mb-8 text-gray-600">
              Fill the form and our team will contact you shortly about your law coaching journey.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                    <input
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 focus:ring-4 focus:ring-violet-100 focus:border-violet-500 outline-none"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 focus:ring-4 focus:ring-violet-100 focus:border-violet-500 outline-none"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" size={18} />
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 focus:ring-4 focus:ring-violet-100 focus:border-violet-500 outline-none"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              {/* ✅ Select Course - নতুন যোগ করা */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Select Course <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full h-14 px-4 pr-12 rounded-xl border border-gray-200 focus:ring-4 focus:ring-violet-100 focus:border-violet-500 outline-none appearance-none bg-white"
                    required
                  >
                    {courseOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {/* Custom Arrow */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-4 focus:ring-violet-100 focus:border-violet-500 outline-none"
                  placeholder="Write your message about law coaching..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-lg hover:-translate-y-1 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send size={18} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}