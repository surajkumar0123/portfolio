import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  Code,
  Palette,
  Smartphone,
  Database,
  RefreshCcw,
  Search,
  BookOpen,
  Users,
} from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import Project from "./projects";
import PersonalProject from "./personalProject";
import Skills from "./Skills";
const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const AnimatedBackground = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden opacity-20">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/30 via-purple-900/30 to-violet-900/30 backdrop-blur-sm"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
      <div
        className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-indigo-600/10 rounded-full filter blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-2/3 left-1/3 w-64 h-64 bg-violet-500/10 rounded-full filter blur-3xl animate-pulse-slow"
        style={{ animationDelay: "4s" }}
      ></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <AnimatedBackground />
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Suraj Kumar
            </h1>
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Skills", "Projects", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-white/80 hover:text-purple-300 transition-colors duration-300"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </nav>
      <section
        id="home"
        className="pt-32 pb-20 flex items-center justify-center px-6 relative"
      >
        <div
          className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Software{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Developing applications across web and mobile platforms.
          </p>
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com/surajkumar0123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-purple-300 transition-colors duration-300 transform hover:scale-110"
            >
              <Github size={28} />
            </a>
            <a
              href="https://linkedin.com/in/suraj-kumar-324b03256"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-purple-300 transition-colors duration-300 transform hover:scale-110"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:surajkumar.sde@gmail.com"
              className="text-white/80 hover:text-purple-300 transition-colors duration-300 transform hover:scale-110"
            >
              <Mail size={28} />
            </a>
            <a
              href="https://leetcode.com/u/surajkr007/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-purple-300 transition-colors duration-300 transform hover:scale-110"
            >
              <SiLeetcode size={28} />
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40"
            >
              View Projects <ChevronDown className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>
      <section id="about" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
              <p className="text-gray-300 text-lg mb-6">
                I'm a Software Developer specializing in full-stack development,
                capable of handling both frontend and backend. I have worked on
                building mobile apps, websites, and event-driven microservices
                using AWS.
              </p>

              <p className="text-gray-300 text-lg mb-8">
                Beyond coding, I enjoy deepening my knowledge of software
                architecture, cloud services, and building scalable applications
                that solve real-world problems.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">
                  Full-Stack Development
                </span>
                <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                  REST & GraphQL APIs
                </span>
                <span className="px-4 py-2 bg-violet-500/20 text-violet-300 rounded-full text-sm">
                  Cloud & Microservices
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl backdrop-blur-sm border border-white/10 flex flex-col items-center justify-center p-8">
                {/* Make emoji big */}
                <div className="text-[120px] mb-6 leading-none">👨‍💻</div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-slate-800/50 p-4 rounded-lg flex items-center">
                    <RefreshCcw className="text-indigo-400 mr-2" size={20} />
                    <span className="text-sm">Adaptability</span>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-lg flex items-center">
                    <Search className="text-purple-400 mr-2" size={20} />
                    <span className="text-sm">Problem Analysis</span>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-lg flex items-center">
                    <BookOpen className="text-indigo-400 mr-2" size={20} />
                    <span className="text-sm">Continuous Learning</span>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-lg flex items-center">
                    <Users className="text-purple-400 mr-2" size={20} />
                    <span className="text-sm">Collaboration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Skills />
      <section id="projects">
        <Project />
        <PersonalProject />
      </section>
      <section id="contact" className="py-20 px-6 bg-slate-900/50 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Let's Work Together
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all duration-300">
              <Mail className="text-indigo-400 mx-auto mb-4" size={32} />
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <a
                href="mailto:surajkumar.sde@gmail.com"
                className="text-gray-300 hover:text-indigo-300 transition-colors"
              >
                surajkumar.sde@gmail.com
              </a>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <Github className="text-purple-400 mx-auto mb-4" size={32} />
              <h3 className="text-white font-semibold mb-2">GitHub</h3>
              <a
                href="https://github.com/surajkumar0123"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-purple-300 transition-colors"
              >
                @surajkumar0123
              </a>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-violet-500/50 transition-all duration-300">
              <Linkedin className="text-violet-400 mx-auto mb-4" size={32} />
              <h3 className="text-white font-semibold mb-2">LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/suraj-kumar-324b03256/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-violet-300 transition-colors"
              >
                Suraj Kumar
              </a>
            </div>
          </div>
          <a
            href="mailto:surajkumar.sde@gmail.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40"
          >
            Get In Touch
          </a>
        </div>
      </section>
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Suraj Kumar.
          </p>
        </div>
      </footer>
      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
        @keyframes spin-slow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
