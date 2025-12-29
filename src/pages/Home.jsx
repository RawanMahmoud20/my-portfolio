import React from "react";
import { useTheme } from "../Context/Theme/ThemeContext";
import img from "../assets/me.jpg"  
import {
  FaCode,
  FaDatabase,
  FaPython,
  FaGraduationCap,
  FaShieldAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Home = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-pink-400" : "text-pink-600";

  const roles = [
    {
      icon: FaCode,
      title: "Full Stack Developer",
      desc: "Building complete web solutions",
    },
    {
      icon: FaDatabase,
      title: "MERN Stack Developer",
      desc: "MongoDB, Express, React, Node.js",
    },
    {
      icon: FaGraduationCap,
      title: "Bachelor’s in Software Engineering",
      desc: "Strong foundation in software design and problem-solving",
    },
    {
      icon: FaPython,
      title: "Data Science Enthusiast",
      desc: "Exploring artificial intelligence and data visualization techniques",
    },
    {
      icon: FaDatabase,
      title: "State Management & APIs",
      desc: "Redux Toolkit, React Query, RESTful APIs, Data Fetching & Caching",
    },
    {
      icon: FaShieldAlt,
      title: "Accessibility & UX",
      desc: "WCAG standards, user-focused design, and responsive UI/UX",
    },
  ];

  return (
    <div
      className={`${containerBg} min-h-screen transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start pt-14">
          <div className="flex flex-col justify-center text-center md:text-left">
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                Rawan Mahmoud
              </span>
            </h1>

            <p
              className={`text-lg sm:text-xl md:text-2xl font-semibold mb-6 ${textSecondary}`}
            >
              Full Stack Developer | MERN Specialist
            </p>

            <p
              className={`text-base sm:text-lg leading-relaxed mb-8 ${textPrimary}`}
            >
              I'm a passionate{" "}
              <span className="font-semibold">Full Stack Developer</span>{" "}
              specializing in the{" "}
              <span className="font-semibold">MERN Stack</span>. I build high-performance, responsive, and accessible web applications, 
              adhering to <span className="font-semibold">WCAG standards</span> 
              
              , explore <span className="font-semibold">user-focused solutions</span> and{" "}
              <span className="font-semibold">Data Science</span>, and love
              solving challenging{" "}
              <span className="font-semibold">Data Structure & Algorithm</span>{" "}
              problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/work">
                <button
                  className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base cursor-pointer ${
                    isDark
                      ? "bg-pink-600 hover:bg-pink-700 text-white"
                      : "bg-pink-600 hover:bg-pink-700 text-white"
                  }`}
                >
                  View My Work
                </button>
              </Link>

              <Link to="/connect">
                <button
                  className={`px-8 py-3 rounded-lg font-semibold border-2 transition-all duration-300 text-sm sm:text-base cursor-pointer ${
                    isDark
                      ? "border-pink-400 text-pink-400 hover:bg-pink-950"
                      : "border-pink-600 text-pink-600 hover:bg-pink-50"
                  }`}
                >
                  Get in Touch
                </button>
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div
              className={`relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-4 ${
                isDark ? "border-pink-900/40" : "border-pink-200"
              } shadow-2xl`}
            >
              <img
                src={img}
                alt="Aadarsh Shrivastav"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((role, idx) => {
                const Icon = role.icon;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                      isDark
                        ? "bg-pink-950 hover:bg-pink-900/80"
                        : "bg-pink-100 hover:bg-pink-200"
                    }`}
                  >
                    <Icon className={`text-xl sm:text-2xl ${textSecondary}`} />
                    <div>
                      <h4
                        className={`font-bold text-base sm:text-lg ${
                          isDark ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {role.title}
                      </h4>
                      <p
                        className={`text-sm sm:text-base ${textPrimary} leading-snug`}
                      >
                        {role.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;