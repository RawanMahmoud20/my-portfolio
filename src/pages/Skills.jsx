import React from 'react';
import { useTheme } from "../Context/Theme/ThemeContext";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
const categories=[
  {
    title: "Programming Languages",
    skills: [
      { name: "C", level: 85, icon: "⚙️" },
      { name: "C++", level: 90, icon: "🔧" },
      { name: "Java", level: 90, icon: "☕" },
      { name: "JavaScript", level: 95, icon: "⚡" },
      { name: "TypeScript", level: 90, icon: "⚡" },
    ],


  },
  {
    title: "Web Development",
    skills: [
      { name: "React", level: 92, icon: "⚛️" },
      { name: "HTML", level: 95, icon: "🌐" },
      { name: "CSS", level: 95, icon: "🎨" },
      { name: "Tailwind", level: 88, icon: "💨" },
      { name: "MERN Stack", level: 85, icon: "📚" },
      { name: "Next Js", level: 85, icon: "📚" },
      { name: "Django", level:80, icon: "🐍" },
    ],
  },
  {
    title: "Database & Backend",
    skills: [
      { name: "SQL", level: 85, icon: "🗄️" },
      { name: "MySQL", level: 82, icon: "🐬" },
      { name: "MongoDB", level: 80, icon: "🍃" },
      { name: "Node.js", level: 75, icon: "🟢" },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", level: 98, icon: "📋" },
      { name: "GitHub", level: 95, icon: "🐙" },
      { name: "VS Code", level: 95, icon: "💻" },
      { name: "Tkinter", level: 80, icon: "🖥️" },
    ],
  },
  {
    title: "Computer Science",
    skills: [
      { name: "Data Structures", level: 94, icon: "🏗️" },
      { name: "Algorithms", level: 90, icon: "🧠" },
      { name: "Computer Architecture", level: 91, icon: "🔧" },
      { name: "System Design", level: 96, icon: "📐" },
    ],
  },
]
const Skills = () => {
  const { theme } = useTheme();
  
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const isDark = theme === "dark";
  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-pink-400" : "text-pink-600";

  const cardBg = isDark
    ? "bg-pink-950/50 border-pink-900/40"
    : "bg-pink-50 border-pink-200";
  const accentBg = isDark ? "bg-pink-900/30" : "bg-pink-100/50";

    useEffect(() => {
    setIsVisible(true);
  }, []);

  const SkillBar = ({ skill, delay }) => {
    const [animatedLevel, setAnimatedLevel] = useState(0);

    useEffect(() => {
      const timer = setTimeout(() => {
        setAnimatedLevel(skill.level);
      }, delay);
      return () => clearTimeout(timer);
    }, [skill.level, delay]);

    return (
      <div className="mb-4 group">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{skill.icon}</span>
            <span
              className={`font-semibold ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              {skill.name}
            </span>
          </div>
          <span
            className={`text-sm font-medium ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {skill.level}%
          </span>
        </div>
        <div
          className={`w-full rounded-full h-2.5 overflow-hidden ${
            isDark ? "bg-pink-900/30" : "bg-pink-200"
          }`}
        >
          <div
            className="h-2.5 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${animatedLevel}%` }}
          />
        </div>
      </div>
    );
  };  

    return (
    <div
      className={`${containerBg} min-h-screen transition-colors duration-300 px-4 sm:px-6 lg:px-8 py-16 md:py-24`}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent [text-fill-color:transparent] mb-4 leading-snug overflow-visible pb-1 pt-4">
            My Skills
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-pink-600 mx-auto rounded-full mb-6"></div>
          <p className={`text-lg md:text-xl ${textPrimary} max-w-3xl mx-auto`}>
            A comprehensive overview of my technical expertise across different
            domains of software development
          </p>
        </div>

        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 opacity-0 animate-fade-in`}
          style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
        >
          <div
            className={`text-center ${cardBg} rounded-2xl p-6 border-2 transition-all duration-300 hover:-translate-y-2`}
          >
            <div className={`text-3xl font-bold ${textSecondary} mb-2`}>
              20+
            </div>
            <div className={`text-sm font-medium ${textPrimary}`}>
              Technologies
            </div>
          </div>
          <div
            className={`text-center ${cardBg} rounded-2xl p-6 border-2 transition-all duration-300 hover:-translate-y-2`}
          >
            <div className={`text-3xl font-bold ${textSecondary} mb-2`}>5</div>
            <div className={`text-sm font-medium ${textPrimary}`}>
              Categories
            </div>
          </div>
          <div
            className={`text-center ${cardBg} rounded-2xl p-6 border-2 transition-all duration-300 hover:-translate-y-2`}
          >
            <div className={`text-3xl font-bold ${textSecondary} mb-2`}>5+</div>
            <div className={`text-sm font-medium ${textPrimary}`}>
              Years Learning
            </div>
          </div>
          <div
            className={`text-center ${cardBg} rounded-2xl p-6 border-2 transition-all duration-300 hover:-translate-y-2`}
          >
            <div className={`text-3xl font-bold ${textSecondary} mb-2`}>∞</div>
            <div className={`text-sm font-medium ${textPrimary}`}>Passion</div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {categories.map((category, idx) => (
            <div
              key={category.title}
              className={`relative transition-all duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ animationDelay: `${0.6 + idx * 0.15}s` }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                className={`${cardBg} rounded-2xl border-2 p-8 transition-all duration-300 ${
                  hoveredCard === idx
                    ? isDark
                      ? "border-pink-600 shadow-lg shadow-pink-900/20"
                      : "border-pink-400 shadow-lg shadow-pink-200"
                    : ""
                }`}
              >
                <h2 className={`text-2xl font-bold mb-6 ${textSecondary}`}>
                  {category.title}
                </h2>

                <div className="space-y-1">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      delay={600 + idx * 150 + skillIdx * 100}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 opacity-0 animate-fade-in rounded-2xl p-8 md:p-12 ${
            isDark
              ? "bg-pink-950/50 border-2 border-pink-900/40"
              : "bg-pink-100/50 border-2 border-pink-200"
          }`}
          style={{ animationDelay: "1.8s", animationFillMode: "forwards" }}
        >
          <h2
            className={`text-4xl font-bold mb-6 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Continuous Learning
          </h2>
          <p className={`text-lg mb-8 ${textPrimary}`}>
            Technology evolves rapidly—and so do I.
            I’m committed to continuous learning by exploring new frameworks, emerging technologies, and constantly refining my skills. My journey in tech is just beginning,
            and I’m excited about the opportunities ahead.
          </p>
          <div className="flex gap-4 flex-wrap">
            <div
              className={`${accentBg} border-2 ${
                isDark ? "border-pink-800" : "border-pink-300"
              } px-6 py-3 rounded-full text-sm font-semibold ${textPrimary}`}
            >
              🎯 Currently Learning: Cloud Computing
            </div>
            <div
              className={`${accentBg} border-2 ${
                isDark ? "border-pink-800" : "border-pink-300"
              } px-6 py-3 rounded-full text-sm font-semibold ${textPrimary}`}
            >
              🚀 Next Goal: Advanced Cloud Architecture & Deployment
            </div>
            <div
              className={`${accentBg} border-2 ${
                isDark ? "border-pink-800" : "border-pink-300"
              } px-6 py-3 rounded-full text-sm font-semibold ${textPrimary}`}
            >
              💡 Exploring: AI/ML
            </div>
          </div>
        </div>
        <div
          className={`text-center mt-16 opacity-0 animate-fade-in`}
          style={{ animationDelay: "2.1s", animationFillMode: "forwards" }}
        >
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/work">
              <button className="bg-pink-600 cursor-pointer hover:bg-pink-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                View My Projects
              </button>
            </Link>

            <Link to="/connect">
              <button
                className={`${
                  isDark
                    ? "border-2 border-pink-400 text-pink-400 hover:bg-pink-950"
                    : "border-2 border-pink-600 text-pink-600 hover:bg-pink-50"
                } px-8 py-4 cursor-pointer rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1`}
              >
                Let's Collaborate
              </button>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Skills;