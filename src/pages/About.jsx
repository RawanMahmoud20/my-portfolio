import React from "react";
import { useTheme } from "../Context/Theme/ThemeContext";
import { FaCode, FaUserTie, FaDatabase, FaArrowRight } from "react-icons/fa";

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const headingColor = isDark ? "text-white" : "text-gray-900";
  const cardBg = isDark ? "bg-pink-950/40" : "bg-pink-50";
  const borderColor = isDark ? "border-pink-900/40" : "border-pink-100";

  const journey = [
    {
      icon: <FaUserTie className="text-2xl text-pink-500" />,
      title: "Administrative & Technical Support",
      description:
        "Over 3 years providing administrative, systems, and operational support, ensuring data accuracy, workflow efficiency, and team coordination in fast-paced environments.",
    },
    {
      icon: <FaCode className="text-2xl text-pink-500" />,
      title: "Frontend & Full-Stack Development",
      description:
        "Hands-on experience building scalable web applications using React.js, Next.js, Node.js, Redux, and MongoDB, focusing on clean architecture and responsive UI.",
    },
    {
      icon: <FaDatabase className="text-2xl text-pink-500" />,
      title: "Project & Data Management",
      description:
        "Expertise in database handling, CRUD operations, record keeping, reporting, and maintaining structured digital systems with compliance and security.",
    },
  ];

  const skills = [
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind"],
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "Express", "MongoDB", "REST APIs", "Next.js API Routes"],
    },
    {
      category: "Tools & Platforms",
      items: ["Redux Toolkit", "Git/GitHub", "Vercel", "Figma", "Adobe XD", "Jest", "MS Office"],
    },
  ];

  return (
    <div className={`${containerBg} min-h-screen py-20 transition-colors duration-300 relative overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-6xl font-bold mb-4 ${headingColor} pt-4`}>
            About <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">Me</span>
          </h1>
           <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-pink-600 mx-auto rounded-full mb-6"></div>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto ${textPrimary}`}>
            A passionate developer and learner on a continuous journey of growth
            and innovation
          </p>
        </div>

        <div
          className={`rounded-2xl border ${borderColor} ${cardBg} p-8 md:p-10 mb-16 backdrop-blur-sm shadow-xl`}
        >
          <h2 className={`text-3xl font-bold mb-6 ${headingColor}`}>
            Welcome to My Journey
          </h2>
          <p className={`text-lg leading-relaxed ${textPrimary} mb-4`}>
            I'm{" "}
            <span className="font-semibold text-pink-500">
              Rawan Mahmoud Al-Sheikh Yousef
            </span>
            , a Full-Stack Developer and Administrative Professional based in Gaza, Palestine. I bring over 3 
            years of experience in administrative support, digital systems management, and full-stack web development, combining technical expertise with operational efficiency.
          </p>
          <p className={`text-lg leading-relaxed ${textPrimary}`}>
          Over the past 3+ years, I have combined administrative expertise with full-stack web development, mastering technologies from front-end React/Next.js to back-end Node.js and database management. I focus on building scalable, user-friendly applications while ensuring efficient operational workflows and system reliability.
        </p>

        </div>



     

        <div className="mb-16">
          <h2 className={`text-3xl font-bold text-center mb-12 ${headingColor}`}>
            Technical <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className={`rounded-xl border ${borderColor} ${cardBg} p-6`}>
                <h3 className={`text-xl font-bold mb-4 ${headingColor}`}>{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className={`px-3 py-1.5 rounded-full text-sm font-medium ${isDark ? "bg-pink-900/60 text-pink-300 border border-pink-700/50" : "bg-pink-100 text-pink-700 border border-pink-200"}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className={`text-lg mb-8 ${textPrimary}`}>
            Interested in collaborating or learning more about my work?
          </p>
          <a
            href="/work"
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 ${isDark ? "bg-pink-600 hover:bg-pink-700 text-white shadow-lg" : "bg-pink-600 hover:bg-pink-700 text-white shadow-lg"}`}
          >
            View My Projects <FaArrowRight className="text-sm" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
