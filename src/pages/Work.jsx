import React, { useState } from "react";
import { useTheme } from "../Context/Theme/ThemeContext";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import cal from "../assets/cal.jpg";
import brand from "../assets/BRAND.jpeg";
import port from "../assets/port.png";
import blog from "../assets/blogs.jpg";
import help from "../assets/Help .jpeg";

const Work = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-pink-400" : "text-pink-600";
  const cardBg = isDark
    ? "bg-pink-950 hover:bg-pink-900/50"
    : "bg-pink-50 hover:bg-pink-100";
  const borderColor = isDark ? "border-pink-900/40" : "border-pink-100";

  const projects = [
    {
      title: "Next Calculator",
      desc: "Next Calculator — A modern, responsive calculator application built with React, Redux, and Next.js. The app provides real-time calculations, a clean user interface, and smooth state management for an optimal user experience.",
      img: cal,
      live: "https://calculator-with-next.vercel.app/",
      git: "https://github.com/RawanMahmoud20/CalculatorWithNextCalculator",
      tech: ["React", "Next.js", "Redux", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "BrandProject",
      desc: "BrandProject — A scalable React web application for brand management, featuring dynamic data rendering, CRUD operations, image upload, and efficient state management using Redux Toolkit, designed to deliver a clean and responsive user experience.",
      img: brand,
      git: "https://github.com/RawanMahmoud20/React-Brand-Project",
      tech: ["React", "Node.js", "MongoDB", "Express"],
    },
    {
      title: "Blogify",
      desc: "Blogify — A responsive blog web application built with React and TypeScript, allowing users to create, view, and manage blog posts with a clean and user-friendly interface.",
      img: blog,
      git: "https://github.com/RawanMahmoud20/BlogsTypeScriptWithReact",
      live: "https://blogs-type-script-with-react.vercel.app/",
      tech: ["React", "Node.js", "MongoDB", "TypeScript"],
    },
    
    
     {
      title: "My Portfolio",
      desc: "My Portfolio — A personal website showcasing my skills, projects, and journey as a developer with smooth animations and dark/light mode.",
      img: port,
      live: "https://my-portfolio-gilt-one-46.vercel.app/",
      git: "https://github.com/Aadarsh-max/My-Portfolio",
      tech: ["React", "Framer Motion", "Tailwind", "Next.js"],
    },
    {
      title: "Help Hive",
      desc: "Help Hive — A full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) to manage tasks, donations, and volunteer activities efficiently. The app allows users to create, update, and track tasks, manage organizations, and support community-driven initiatives with a clean, responsive, and user-friendly interface.",
      img: help,
      git: "https://github.com/RawanMahmoud20/ReactApp",
      tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript", "HTML", "CSS", "Redux Toolkit"],
    },
    {
      title: "ExpenseTracker",
      desc: "ExpenseTracker — A personal finance management app built with React.js, enabling users to track expenses, manage budgets, and visualize spending with a clean and responsive interface.",
      img: "./expenses.png",
      git: "https://github.com/RawanMahmoud20/Rawan-Express-Maneger",
      tech: ["React", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "Todo App TS",
      desc: "Todo App TS — A task management web application built with React and TypeScript. The app allows users to create, update, and delete tasks, mark them as completed, and manage their daily to-do lists with a clean and responsive interface.",
      img: "./todo-ts.png", 
      git: "https://github.com/RawanMahmoud20/TodoAPP-TS",
      tech: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    },
   
  ];

  return (
    <div
      className={`${containerBg} min-h-screen py-20 transition-colors duration-300 relative overflow-hidden`}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark
            ? "bg-gradient-to-br from-pink-950/10 via-transparent to-black/30"
            : "bg-gradient-to-br from-pink-50/50 via-transparent to-pink-100/20"
        }`}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            My{" "}
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`rounded-2xl border ${borderColor} shadow-xl overflow-hidden transition-all duration-500 transform ${
                hoveredIndex === index
                  ? "scale-105 -translate-y-3 shadow-2xl"
                  : "hover:-translate-y-2"
              } ${cardBg} group relative`}
            >
          {/* لا يظهر قسم الصورة إلا إذا كان هناك مسار للصورة */}
        {project.img && project.img !== "./todo-ts.png" && project.img !== "./expenses.png" && (
          <div className="relative h-56 overflow-hidden bg-gradient-to-b from-pink-500/10 to-transparent">
            <img
              src={project.img}
              alt={project.title}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                hoveredIndex === index ? "scale-110" : "scale-100"
              }`}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                hoveredIndex === index
                  ? "bg-black/40 opacity-100"
                  : "bg-black/0 opacity-0"
              }`}
            ></div>
          </div>
        )}

          <div className="p-6 flex flex-col justify-between min-h-[350px]">
                <div>
                  <h3
                    className={`text-2xl font-bold mb-3 transition-colors duration-300 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${textPrimary}`}>
                    {project.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all duration-300 ${
                        isDark
                          ? "bg-pink-900/50 text-pink-300 border border-pink-700/50"
                          : "bg-pink-100 text-pink-700 border border-pink-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

               <div className="flex gap-3 mt-4">
          {/* هنا التعديل: لن يظهر الزر إلا إذا كان project.live موجوداً */}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 transform ${
                hoveredIndex === index ? "scale-105" : "scale-100"
              } ${
                isDark
                  ? "bg-pink-600 hover:bg-pink-700 text-white shadow-lg hover:shadow-pink-600/50"
                  : "bg-pink-600 hover:bg-pink-700 text-white shadow-lg hover:shadow-pink-600/30"
              }`}
            >
              <FaExternalLinkAlt className="text-sm" /> Live
            </a>
            )}

        <a
          href={project.git}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold border-2 transition-all duration-300 transform ${
            hoveredIndex === index ? "scale-105" : "scale-100"
          } ${
            isDark
              ? "border-pink-400 text-pink-400 hover:bg-pink-950/50 hover:border-pink-300"
              : "border-pink-600 text-pink-600 hover:bg-pink-50 hover:border-pink-700"
          }`}
        >
              <FaGithub className="text-sm" /> GitHub
      </a>
    </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;