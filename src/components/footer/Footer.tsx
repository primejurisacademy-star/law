import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { MdArrowForward, MdOutlineSchool } from "react-icons/md";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="md:col-span-1 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <MdOutlineSchool className="h-8 w-8 text-violet-400" />
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-2xl font-bold text-transparent">
                Riya Law Academy
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              India's trusted online law coaching institute for{" "}
              <strong className="text-white">LLB</strong>,{" "}
              <strong className="text-white">LLM</strong>,{" "}
              <strong className="text-white">Judiciary</strong>, and{" "}
              <strong className="text-white">UGC NET (Law)</strong>. Learn from
              expert faculty with live classes, updated study materials, and
              mock tests.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <SocialLink
                href="https://facebook.com/riyalawacademy"
                icon={<FaFacebook size={18} />}
                label="Facebook"
              />
              <SocialLink
                href="https://instagram.com/riyalawacademy"
                icon={<FaInstagram size={18} />}
                label="Instagram"
              />
              <SocialLink
                href="https://youtube.com/@riyalawacademy"
                icon={<FaYoutube size={18} />}
                label="YouTube"
              />
              <SocialLink
                href="https://twitter.com/riyalawacademy"
                icon={<FaTwitter size={18} />}
                label="Twitter"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <FooterLink href="/" label="Home" />
              <FooterLink href="/about" label="About Us" />
              <FooterLink href="/courses" label="All Courses" />
              <FooterLink href="/success-stories" label="Success Stories" />
              <FooterLink href="/blog" label="All Blogs" />
              <FooterLink href="/mocktest" label="Free Mock Test" />
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Our Courses</h4>
            <div className="flex flex-col gap-3">
              <FooterLink href="/courses/llb" label="LLB" />
              <FooterLink
                href="/courses/llm"
                label="LLM"
              />
              <FooterLink href="/courses/llm-entrance" label="LLM Entrance" />
              <FooterLink href="/courses/judiciary" label="Judiciary" />
              <FooterLink href="/courses/ugc-net-law" label="UGC NET (Law)" />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">
              Get in Touch
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-400" />
                <div>
                  <p className="text-sm font-medium text-white">Office Address</p>
                  <p className="text-sm text-gray-400">
                    Kolkata, West Bengal, India
                  </p>
                  <p className="mt-0.5 text-xs text-violet-400">
                    Online coaching across India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaPhoneAlt className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-400" />
                <div>
                  <p className="text-sm font-medium text-white">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-400" />
                <div>
                  <p className="text-sm font-medium text-white">Email</p>
                  <a
                    href="mailto:info@riyalawacademy.com"
                    className="break-all text-sm text-gray-400 transition hover:text-violet-400"
                  >
                    info@riyalawacademy.com
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-6 rounded-xl border border-gray-800 bg-white/5 p-4">
              <p className="text-sm font-medium text-white">Working Hours</p>
              <div className="mt-2 space-y-1 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Mon - Sat</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Sunday</span>
                  <span>10:00 AM - 2:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-5 py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-400">
              © {currentYear}{" "}
              <Link href="/" className="transition hover:text-violet-400">
                Riya Law Academy
              </Link>
              . All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/privacy-policy"
                className="text-gray-400 transition hover:text-violet-400"
              >
                Privacy Policy
              </Link>
              <span className="text-gray-600">|</span>
              <Link
                href="/terms"
                className="text-gray-400 transition hover:text-violet-400"
              >
                Terms & Conditions
              </Link>
              <span className="text-gray-600">|</span>
              <Link
                href="/refund-policy"
                className="text-gray-400 transition hover:text-violet-400"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Reusable Components
function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm text-gray-400 transition hover:translate-x-1 hover:text-violet-400"
    >
      <MdArrowForward size={14} className="opacity-0 group-hover:opacity-100" />
      {label}
    </Link>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-400 transition hover:border-violet-500 hover:bg-violet-500/20 hover:text-violet-400"
    >
      {icon}
    </a>
  );
}