import React, { useState } from "react";
import studentImage from "./assets/img1.png";
import topCoursesImg from "./assets/top-courses.png";
import happyLearnersImg from "./assets/happy-learners.png";
import liveLearningImg from "./assets/live-learning.png";
import csir from "./assets/csir.png";
import ugc from "./assets/ugc.png";
import cuet from "./assets/cuet.png";
import gatb from "./assets/gatb.png";
import set from "./assets/set.png";
import iitjam from "./assets/iitjam.png";
import blog1 from "./assets/blog1.png";
import blog2 from "./assets/blog2.png";
import blog3 from "./assets/blog3.png";
import newsletterBg from "./assets/newsletter-bg.jpg";
import ananyaPng from "./assets/profile.png";
import raviPng from "./assets/profile.png";
import nehaPng from "./assets/profile.png";
import instructor from "/src/assets/profile.jpg";
import user1 from "/src/assets/profile.jpg";
import user2 from "/src/assets/profile.jpg";
import user3 from "/src/assets/profile.jpg";
import user4 from "/src/assets/profile.jpg";
import logo from "./assets/logo.png";

function MobileMenuButton({ open, setOpen }) {
  return (
    <button
      onClick={() => setOpen(!open)}
      aria-label={open ? "Close menu" : "Open menu"}
      className="md:hidden p-2 rounded-lg hover:bg-gray-100"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        {open ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
    </button>
  );
}

function MobileNav({ open, setOpen }) {
  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute top-0 right-0 h-full w-72 bg-white shadow-xl transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="IFAS" className="h-8 w-8" />
              <span className="font-bold text-lg">IfAS</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="p-2 rounded-md hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col gap-4 text-gray-800 font-medium">
            <a
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              Home
            </a>
            <a
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              Courses
            </a>
            <a
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              About Us
            </a>
            <a
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              FAQ
            </a>
            <a
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              Contact Us
            </a>
          </nav>

          <div className="mt-6">
            <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold">
              Signup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="w-full font-sans">
      {/* ================= HEADER ================= */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-0">
            <img
              src={logo}
              alt="IFAS Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-2xl font-bold text-blue-700">IfAS</span>
          </div>

          {/* Nav (desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <a className="text-blue-600 hover:underline cursor-pointer">Home</a>
            <a className="hover:underline cursor-pointer">Courses</a>
            <a className="hover:underline cursor-pointer">About Us</a>
            <a className="hover:underline cursor-pointer">FAQ</a>
            <a className="hover:underline cursor-pointer">Contact Us</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5">
            {/* Icons */}
            <div className="hidden md:flex items-center gap-5 text-gray-600">
              {/* Cart */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 cursor-pointer hover:text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13M7 13h10M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                />
              </svg>

              {/* User */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 cursor-pointer hover:text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 0115 0"
                />
              </svg>

              {/* Search */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 cursor-pointer hover:text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
                />
              </svg>
            </div>

            {/* Signup Button */}
            <button className="hidden md:inline-block px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold">
              Signup
            </button>

            {/* Mobile menu */}
            <MobileMenuButton open={mobileOpen} setOpen={setMobileOpen} />
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} setOpen={setMobileOpen} />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-purple-600 to-blue-600" />

        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-14">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Achieve Success <br />
              with <span className="text-green-300">India’s No.1</span> <br />
              Online Exam <br />
              Institute
            </h1>

            <p className="mt-6 text-sm md:text-base text-gray-200 max-w-xl tracking-wider">
              JOIN THOUSANDS OF SUCCESSFUL STUDENTS WHO HAVE CRACKED THEIR
              ENTRANCE EXAMS WITH OUR EXPERT-LED ONLINE COURSES.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="px-7 py-3 bg-white text-gray-900 rounded-lg font-semibold">
                Explore Courses
              </button>

              <button className="px-7 py-3 border border-white text-white rounded-lg font-semibold">
                Start Learning for Free
              </button>
            </div>
          </div>

          <div className="relative flex justify-end">
            <img
              src={studentImage}
              alt="Student"
              className=" w-full max-w-md 
                lg:max-w-lg 
                relative 
               top-12
                right-6
               lg:top-8"
            />

            <div className="absolute top-10 left-0  p-4 rounded-xl max-w-xs text-white hidden md:block">
              <p className="font-semibold">Dadasaheb Sondge</p>
              <p className="text-sm mt-1">
                Led by CEO Dadasaheb Sondge, IFAS Publications delivers quality
                educational materials, empowering students and educators.
              </p>

              <div className="flex gap-1 mt-2 text-green-300">★★★★★</div>
            </div>
          </div>
        </div>
      </section>
      {/* ================= WHY CHOOSE IFAS ================= */}
      <section className="bg-gradient-to-b from-white to-blue-100 py-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose <span className="text-emerald-500">IFAS</span> Online?
          </h2>

          <p className="mt-3 text-gray-600">
            12,000+ unique online course list designs
          </p>

          {/* Cards */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              {
                icon: "/icons/expert.png",
                title: "Expert Instructors",
                desc: "Learn from top educators with years of experience in entrance exam coaching.",
              },
              {
                icon: "/icons/study.png",
                title: "Study Material",
                desc: "Access meticulously curated content that covers all aspects of your syllabus.",
              },
              {
                icon: "/icons/live.png",
                title: "Live Classes",
                desc: "Participate in real-time classes where you can ask doubts and engage with peers.",
              },
              {
                icon: "/icons/flexible.png",
                title: "Flexible Learning",
                desc: "Study at your own pace with our recorded sessions and mobile-friendly platform.",
              },
              {
                icon: "/icons/live.png",
                title: "Affordable Pricing",
                desc: "Get quality education at competitive prices with various subscription plans.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="
            bg-white 
            rounded-2xl 
            shadow-md 
            px-5 
            py-4
            text-left 
            border 
            border-gray-100
          "
              >
                <div className="w-20 h-20 mb-2 rounded-full bg-blue-100 flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-25 h-25 object-contain"
                  />
                </div>

                <h3 className="font-semibold text-base text-gray-800">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY LEARN ================= */}
      <section className="bg-gradient-to-r from-blue-700 to-purple-600 py-10 px-4 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Why <span className="text-emerald-300">learn</span> with our
            courses?
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-200">
            Join millions of learners and experience top-notch education with
            expert instructors and real-time learning.
          </p>

          {/* ================= STATS ================= */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-14">
            <div>
              <div className="mb-6 h-32 flex items-center justify-center">
                <img
                  src={topCoursesImg}
                  alt="Top Courses"
                  className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain translate-x-5"
                />
              </div>
              <h3 className="text-4xl font-bold">100+</h3>
              <p className="text-xl mt-2">Top Courses</p>
              <p className="text-sm text-gray-200 mt-3">
                Take courses from the world’s best instructors and universities.
              </p>
            </div>

            <div>
              <div className="mb-6 h-32 flex items-center justify-center">
                <img
                  src={happyLearnersImg}
                  alt="Happy Learners"
                  className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain"
                />
              </div>
              <h3 className="text-4xl font-bold">10 M+</h3>
              <p className="text-xl mt-2">Happy Learners</p>
              <p className="text-sm text-gray-200 mt-3">
                Learners from all around the world.
              </p>
            </div>

            <div>
              <div className="mb-6 h-32 flex items-center justify-center">
                <img
                  src={liveLearningImg}
                  alt="Live Learning"
                  className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain"
                />
              </div>
              <h3 className="text-4xl font-bold">507M+ Hrs</h3>
              <p className="text-xl mt-2">Live Learning</p>
              <p className="text-sm text-gray-200 mt-3">
                Learn your favorite course live with world-class instructors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED COURSES ================= */}
      <section className="bg-gradient-to-b from-white to-blue-100 py-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Featured <span className="text-emerald-500">Courses</span>
          </h2>

          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Explore Our Range of Courses for In-Depth Learning and
            <br className="hidden sm:block" />
            Exam Success
          </p>

          {/* Cards */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: "CSIR NET", count: "5 Courses", logo: csir },
              { name: "UGC NET", count: "16 Courses", logo: ugc },
              { name: "CUET PG", count: "76 Courses", logo: cuet },
              { name: "GAT B", count: "22 Courses", logo: gatb },
              { name: "SET", count: "110 Courses", logo: set },
              { name: "IIT JAM", count: "85 Courses", logo: iitjam },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-blue-600 rounded-2xl px-6 py-10 text-white shadow-lg flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6">
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="w-16 h-16 object-contain"
                  />
                </div>

                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm text-blue-100">{item.count}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="mt-14">
            <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-700 to-purple-600 text-white font-medium shadow-md">
              View All Courses
            </button>
          </div>
        </div>
      </section>

      <div className="w-full bg-white py-10 px-4 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative hidden lg:flex justify-center items-center">
            <div className="absolute -top-28 -left-28 w-72 h-72 bg-purple-500 rounded-full opacity-80"></div>

            <div className="absolute top-24 left-[360px] w-4 h-4 bg-emerald-400 rounded-full"></div>

            <div className="relative bg-gray-100 rounded-[28px] shadow-2xl w-[560px] h-[380px] p-7">
              <div className="flex gap-2 mb-5">
                <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                <span className="w-3 h-3 bg-green-400 rounded-full"></span>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-4 w-[250px]">
                <div className="relative w-full h-[150px] rounded-xl overflow-hidden mb-3">
                  <img
                    src={instructor}
                    alt="Instructor"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 w-full bg-black/60 text-white text-xs text-center py-1">
                    Eveny Howard
                  </div>
                </div>

                <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                  Instructor
                </span>
              </div>

              <div className="flex gap-4 mt-6">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium shadow-md">
                  Present
                </button>

                <button className="bg-emerald-500 text-white px-8 py-3 rounded-full font-medium shadow-md flex items-center gap-2">
                  📞 Call
                </button>
              </div>

              <div className="absolute top-[155px] left-[280px] w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-xl z-10">
                ✋
              </div>

              <div className="absolute top-[70px] right-[120px] bg-white rounded-xl shadow-lg p-2 w-[115px]">
                <div className="relative w-full h-[80px] rounded-lg overflow-hidden">
                  <img
                    src={user1}
                    alt="Tamara Clarke"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 w-full bg-black/60 text-white text-[10px] text-center py-1">
                    Tamara Clarke
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[35px] right-[160px] bg-white rounded-xl shadow-lg p-2 w-[115px]">
                <div className="relative w-full h-[80px] rounded-lg overflow-hidden">
                  <img
                    src={user2}
                    alt="Humbert Holland"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 w-full bg-black/60 text-white text-[10px] text-center py-1">
                    Humbert Holland
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-[20px] top-[70px] bg-white rounded-2xl shadow-xl p-3 w-[130px]">
              <div className="relative w-full h-[95px] rounded-xl overflow-hidden">
                <img
                  src={user3}
                  alt="Adam Levin"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full bg-black/60 text-white text-xs text-center py-1">
                  Adam Levin
                </div>
              </div>
            </div>

            <div className="absolute -right-[70px] bottom-0 bg-white rounded-2xl shadow-xl p-3 w-[170px]">
              <div className="relative w-full h-[125px] rounded-xl overflow-hidden">
                <img
                  src={user4}
                  alt="Patricia Mendoza"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full bg-black/60 text-white text-xs text-center py-1">
                  Patricia Mendoza
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-900 leading-tight">
              Platform <span className="text-emerald-500">Features</span> That
              <br />
              Empower Your Learning
            </h2>

            <ul className="space-y-6">
              {[
                "Live learning and interactive tools",
                "Mobile-friendly access",
                "On-demand content",
                "Personalized learning paths",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 justify-center lg:justify-start"
                >
                  <span className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    ✓
                  </span>
                  <span className="text-gray-700 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="w-full font-sans">
        {/* ================= TESTIMONIALS ================= */}
        <section className="bg-gradient-to-b from-white to-blue-100 py-10 px-4 relative overflow-hidden">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-500">
              Testimonials
            </h2>
            <p className="mt-2 text-gray-600 text-base">
              What our student say about us
            </p>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* CARD 1 */}
              <div className="bg-white rounded-2xl shadow-md p-6 text-left max-w-sm mx-auto">
                <div className="flex items-center gap-3">
                  <img
                    src={ananyaPng}
                    alt="Ananya"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-base text-indigo-900">
                      Ananya S.
                    </h4>
                    <p className="text-xs text-gray-500">
                      GATE Life Sciences Student
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                  IFAS provided a thorough and interactive learning experience.
                  The structured study plans and regular practice tests boosted
                  my confidence, helping me understand complex topics and excel
                  in my exams. I highly recommend IFAS for anyone serious about
                  their career.
                </p>

                <div className="mt-4 flex gap-1 text-yellow-400 text-base">
                  ★ ★ ★ ★ ☆
                </div>
              </div>

              {/* CARD 2 */}
              <div className="bg-white rounded-2xl shadow-md p-6 text-left max-w-sm mx-auto">
                <div className="flex items-center gap-3">
                  <img
                    src={raviPng}
                    alt="Ravi"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-base text-indigo-900">
                      Ravi K.
                    </h4>
                    <p className="text-xs text-gray-500">
                      CSIR NET Life Sciences Student
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                  IFAS made my preparation journey smoother and more effective.
                  The instructors are knowledgeable, and the regular assessments
                  kept me on track. I gained a deeper understanding of the
                  subject and felt more confident during my exams.
                </p>

                <div className="mt-4 flex gap-1 text-yellow-400 text-base">
                  ★ ★ ★ ★ ☆
                </div>
              </div>

              {/* CARD 3 */}
              <div className="bg-white rounded-2xl shadow-md p-6 text-left max-w-sm mx-auto">
                <div className="flex items-center gap-3">
                  <img
                    src={nehaPng}
                    alt="Neha"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-base text-indigo-900">
                      Neha R.
                    </h4>
                    <p className="text-xs text-gray-500">
                      IIT JAM Biotechnology Student
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                  The personalized support at IFAS was exceptional. I received
                  clear explanations of tough concepts and felt well-prepared
                  for the exam. The interactive format made learning enjoyable
                  and productive.
                </p>

                <div className="mt-4 flex gap-1 text-yellow-400 text-base">
                  ★ ★ ★ ★ ☆
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="w-full font-sans bg-white">
        {/* ================= LATEST BLOGS ================= */}
        <section className="py-10 px-8">
          <div className="max-w-7xl mx-auto text-center">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Latest <span className="text-emerald-500">Blogs</span>
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              <br className="hidden sm:block" />
              do eiusmod tempor incididunt ut labore veniam...
            </p>

            {/* Blog Cards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-left">
              {/* Blog Card 1 */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src={blog1}
                  alt="UGC NET Exam Pattern"
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Ujjwal Tripathy / 26 December 2024</span>
                    <span>8 Min</span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-indigo-900 leading-snug">
                    UGC NET Exam Pattern 2024: Paper 1 and 2 Marking Scheme and
                    Key Instructions
                  </h3>
                </div>
              </div>

              {/* Blog Card 2 */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src={blog2}
                  alt="JEST Application"
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Siddharth Gangwar / 24 December 2024</span>
                    <span>9 Min</span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-indigo-900 leading-snug">
                    JEST Application Form 2025, Application Fee, Apply Online
                    Link
                  </h3>
                </div>
              </div>

              {/* Blog Card 3 */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src={blog3}
                  alt="UGC NET 2025"
                  className="w-full h-44 object-cover"
                />

                <div className="p-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Ujjwal Tripathy / 22 December 2024</span>
                    <span>10 Min</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-indigo-900 leading-snug">
                    UGC NET 2025: Notification, Application Form, Exam Dates,
                    Eligibility, Pattern & Syllabus
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= NEWSLETTER ================= */}
        <section className="py-8 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div
              className="relative rounded-xl overflow-hidden bg-cover bg-center"
              style={{ backgroundImage: `url(${newsletterBg})` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>

              <div className="relative px-5 py-8 text-center text-white">
                <h2 className="text-xl md:text-2xl font-bold">
                  Subscribe to our newsletter
                </h2>

                <p className="mt-2 max-w-lg mx-auto text-xs md:text-sm text-gray-200">
                  Subscribe today to unlock a wealth of knowledge, delivered
                  right to your email, and stay ahead of the curve with ease.
                </p>

                <div className="mt-4 max-w-lg mx-auto bg-white rounded-lg p-1 flex flex-col sm:flex-row items-center gap-2 shadow-md">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 text-gray-700 outline-none rounded-md text-xs md:text-sm"
                  />

                  <button className="w-full sm:w-auto px-5 py-2 rounded-md bg-indigo-600 text-white font-semibold text-xs md:text-sm hover:bg-indigo-700 transition">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              <div>
                <div className="flex items-center gap-0">
                  <img
                    src={logo}
                    alt="IFAS Logo"
                    className="w-14 h-14 object-contain"
                  />
                  <span className="text-2xl font-bold">IfAS</span>
                </div>

                <p className="mt-4 text-gray-200 max-w-sm leading-relaxed text-sm">
                  Let's grow up your education level up, We are here to help you
                  keep focus when studying.
                </p>

                <h4 className="mt-6 text-lg font-semibold">Download App Now</h4>

                <div className="mt-4 flex flex-cols-2 sm:flex-row gap-3">
                  <a
                    href="#"
                    className="flex items-center gap-3 bg-black/30 hover:bg-black/40 transition px-4 py-3 rounded-lg"
                  >
                    <svg
                      className="w-7 h-7"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M16.365 1.43c0 1.14-.465 2.204-1.2 3.02-.775.85-2.05 1.51-3.25 1.41-.15-1.15.45-2.33 1.18-3.11.8-.86 2.13-1.49 3.27-1.32zM20.58 17.32c-.62 1.42-.91 2.05-1.7 3.32-1.1 1.73-2.65 3.88-4.56 3.9-1.7.02-2.14-1.1-4.46-1.1-2.32 0-2.81 1.08-4.5 1.12-1.9.04-3.35-1.96-4.45-3.68C-.14 18.1-2.6 11.1 1.1 6.55c1.64-2.02 4.14-3.2 6.45-3.2 2.27 0 3.7 1.12 5.58 1.12 1.83 0 2.96-1.12 5.56-1.12.85 0 3.5.47 5.15 3.55-4.52 2.48-3.78 8.9.74 10.42z" />
                    </svg>
                    <div className="leading-tight">
                      <p className="text-xs text-gray-300">Download on the</p>
                      <p className="text-sm font-semibold">App Store</p>
                    </div>
                  </a>

                  <a
                    href="#"
                    className="flex items-center gap-3 bg-black/30 hover:bg-black/40 transition px-4 py-3 rounded-lg"
                  >
                    <svg
                      className="w-7 h-7"
                      viewBox="0 0 512 512"
                      fill="currentColor"
                    >
                      <path d="M325.3 234.3L104.6 13.6C98.5 7.5 89.6 4.6 81 6.6L280.7 256 81 505.4c8.6 2 17.5-.9 23.6-7l220.7-220.7zM353.3 206.3l-46.1-46.1L280.7 256l26.5 95.8 46.1-46.1c8.3-8.3 8.3-21.8 0-30.1zM36.3 37.3C33.1 43.6 32 51 32 59v394c0 8 1.1 15.4 4.3 21.7L261.7 256 36.3 37.3z" />
                    </svg>
                    <div className="leading-tight">
                      <p className="text-xs text-gray-300">Get it on</p>
                      <p className="text-sm font-semibold">Google Play</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="lg:pl-16">
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-3 text-gray-200 text-sm">
                  <li className="hover:text-white cursor-pointer">About</li>
                  <li className="hover:text-white cursor-pointer">Course</li>
                  <li className="hover:text-white cursor-pointer">Blog</li>
                  <li className="hover:text-white cursor-pointer">Contact</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">Contact us</h4>

                <ul className="space-y-4 text-gray-200 text-sm">
                  <li className="flex gap-3 items-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.57 2.6a2 2 0 0 1-.45 2.11L9.03 10.97a16 16 0 0 0 4 4l1.54-1.09a2 2 0 0 1 2.11-.45c.83.25 1.7.45 2.6.57A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+91-9172266888</span>
                  </li>

                  <li className="flex gap-3 items-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                    <span>info@yopmail.com</span>
                  </li>

                  <li className="flex gap-3 items-start">
                    <svg
                      className="w-5 h-5 text-white mt-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21s-6-5.33-6-10a6 6 0 0 1 12 0c0 4.67-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2" />
                    </svg>
                    <span>
                      ISH Infotech, Phase 1, Hinjewadi, Pune, Maharashtra -
                      411057
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-white/30 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs text-gray-200">
                Copyright 2023 | All Rights Reserved
              </p>

              <div className="flex gap-6 text-lg">
                <span className="cursor-pointer hover:opacity-80">ⓕ</span>
                <span className="cursor-pointer hover:opacity-80">𝕏</span>
                <span className="cursor-pointer hover:opacity-80">◎</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
