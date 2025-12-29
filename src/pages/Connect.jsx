import React from "react";
import {
  Mail,
  Phone,
  GraduationCap,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Twitter,
  Facebook,
  Youtube,
  User,
} from "lucide-react";
import { useTheme } from "../Context/Theme/ThemeContext";
import { AtSign } from "lucide-react";
import img from "../assets/me.jpg"  
const Connect = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const contacts = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "rawanmahmoud323@gmail.com",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Alternate Email",
      value: "rawanmahmoud323@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+972 59-813-7927",
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: "Education",
      value: "Bachelor’s in Software Engineering | Al-Azhar University",
    },
  ];

  const socials = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      link: "https://github.com/RawanMahmoud20",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/rawan-al-sheikh-yousef-898625272/",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      label: "Instagram",
      link: "https://www.instagram.com/rawan_mahmoud9122/",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      link: "https://wa.me/972598137927",
    },
    {
      icon: <AtSign className="w-5 h-5" />,
      label: "Threads",
      link: "https://www.threads.com/@rawan_mahmoud9122",
    },
    {
      icon: <Facebook className="w-5 h-5" />,
      label: "Facebook",
      link: "https://www.facebook.com/profile.php?id=100012798346138",
    },
    
  ];

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 py-12 pt-24 transition-colors duration-500 ${
        isDark
          ? "bg-black text-gray-300"
          : "bg-gradient-to-br from-slate-50 via-pink-50 to-indigo-100 text-gray-700"
      }`}
    >
      <div
        className={`max-w-4xl w-full rounded-3xl p-8 backdrop-blur-sm shadow-2xl border transition-all duration-500 ${
          isDark
            ? "bg-pink-950/40 border-pink-900/40"
            : "bg-white/90 border-pink-100"
        }`}
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 p-1">
              <div
                className={`w-full h-full rounded-2xl flex items-center justify-center overflow-hidden ${
                  isDark ? "bg-black" : "bg-white"
                }`}
              >
                {/* <User className="w-16 h-16 text-pink-600" /> */}
                {/* Replace with actual image */}
                <img
                  src={img}
                  alt="Rawan Mahmoud"
                  className="absolute inset-0 object-cover w-full h-full rounded-2xl opacity-90"
                />
              </div>
            </div>
          </div>

          <h1
            className={`text-4xl font-bold mb-3 text-center leading-tight ${
              isDark ? "text-gray-200" : "text-gray-800"
            }`}
          >
            Connect with{" "}
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
             Rawan Mahmoud 
            </span>
          </h1>
          <p
            className={`mt-2  text-lg font-medium ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            📍 Gaza, Palestine | ✉️ Rawanmahmoud323@gmail.com
          </p>
          <p
            className={` mt-3 text-lg font-medium ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Age: 23 Years
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid gap-4 mb-8">
          {contacts.map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-500 cursor-pointer border ${
                isDark
                  ? "bg-pink-950/40 border-pink-900/40 hover:bg-pink-950"
                  : "bg-white/80 border-pink-100 hover:bg-pink-50"
              } hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-pink-600">{item.icon}</div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </p>
                <p
                  className={`font-semibold text-lg ${
                    isDark ? "text-gray-200" : "text-gray-800"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <h2
          className={`text-2xl font-semibold mb-6 text-center ${
            isDark ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Find Me On
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 rounded-xl px-5 py-4 border transition-all duration-500 group hover:-translate-y-1 ${
                isDark
                  ? "bg-pink-950/40 border-pink-900/40 hover:bg-pink-950 hover:text-pink-400"
                  : "bg-white/80 border-pink-100 hover:bg-pink-50 hover:text-pink-700"
              }`}
            >
              <div className="group-hover:scale-125 transition-transform duration-300">
                {social.icon}
              </div>
              <span className="font-medium">{social.label}</span>
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <a
            href="mailto:Rawanmahmoud323@gmail.com"
            className={`px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-500 text-center ${
              isDark
                ? "bg-pink-900 text-white hover:scale-110"
                : "bg-pink-100 text-pink-600 hover:bg-pink-200 hover:scale-110"
            }`}
          >
            <Mail className="inline w-5 h-5 mr-2" />
            Send Email
          </a>

          <a
            href="https://wa.me/7620457148"
            className={`px-8 py-4 rounded-xl border-2 font-semibold transition-all duration-500 text-center ${
              isDark
                ? "border-pink-900 text-pink-400 hover:bg-green-600 hover:text-white hover:border-green-600"
                : "border-pink-600 text-pink-600 hover:bg-green-500 hover:text-white hover:border-green-500"
            }`}
          >
            <MessageCircle className="inline w-5 h-5 mr-2" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Connect;