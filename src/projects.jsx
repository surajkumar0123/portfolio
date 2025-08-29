import React, { useState } from "react";
import { Github, ExternalLink, X } from "lucide-react";
import ss from "./assets/agrimystic/ss.png";
import logo from "./assets/taskplanet/logo.png";
import aa from "./assets/rupkala/aa.jpg";
import bb from "./assets/rupkala/bb.jpg";
import cc from "./assets/rupkala/cc.jpg";
import dd from "./assets/rupkala/dd.png";
import ee from "./assets/rupkala/ee.png";
import ff from "./assets/rupkala/ff.png";
import gg from "./assets/rupkala/gg.png";
// Import images from ./assets/agrimystic folder
import a from "./assets/agrimystic/a.png";
import b from "./assets/agrimystic/b.png";
import c from "./assets/agrimystic/c.png";
import d from "./assets/agrimystic/d.png";
import e from "./assets/agrimystic/e.png";
import f from "./assets/agrimystic/f.png";
import g from "./assets/agrimystic/g.png";
import h from "./assets/agrimystic/h.png";
import i from "./assets/agrimystic/i.png";
import j from "./assets/agrimystic/j.png";
import k from "./assets/agrimystic/k.png";
import l from "./assets/agrimystic/l.png";
import m from "./assets/agrimystic/m.png";
import n from "./assets/agrimystic/n.png";
import o from "./assets/agrimystic/o.png";
import p from "./assets/agrimystic/p.png";
import q from "./assets/agrimystic/q.png";
import r from "./assets/agrimystic/r.png";
import s from "./assets/agrimystic/s.png";
import t from "./assets/agrimystic/t.png";
import u from "./assets/agrimystic/u.png";
import v from "./assets/agrimystic/v.png";
import w from "./assets/agrimystic/w.png";
import x from "./assets/agrimystic/x.png";
import y from "./assets/agrimystic/y.png";
import z from "./assets/agrimystic/z.png";

// Dummy project data with image imports
const projects = [
  {
    id: 1,
    title: "Agrimystic (App) (Freelance) ",
    description:
      "A Cross-platform farming app (iOS and Android with Expo) enabling farmers to purchase agricultural supplies, identify crop diseases, and make secure payments via Razorpay and trade with merchants",
    subdescription:
      "ROR on backend and Expo on frontend (Coming soon on Playstore)",
    tech: ["Expo Go", "Rails (Backend)", "Razorpay"],
    images: [
      a,
      b,
      c,
      d,
      e,
      f,
      g,
      h,
      i,
      j,
      k,
      l,
      m,
      n,
      o,
      p,
      q,
      r,
      s,
      t,
      u,
      v,
      w,
      x,
      y,
      z,
    ],
  },
  {
    id: 2,
    title: "TaskPlanet (Internship) ",
    description:
      "Online Side Earning Platform On Task Completion. >15000 Active users (50k+ Downloads)",
    subdescription:
      "Worked as Frontend Developer for both website and app and developed many features and ui currently present in app",
    tech: ["React", "React Native", "MERN"],
    liveweb: "https://taskplanet.org",
    interncert:
      "https://drive.google.com/file/d/1gcBksICJRdz3G5ayuf_NRSw4yanqXxfo/view?usp=sharing",
    liveapp:
      "https://play.google.com/store/search?q=taskplanet&c=apps&hl=en_IN",
    images: [logo],
  },
  {
    id: 3,
    title: "Rupkala (Website) (Freelance) ",
    description: "Fashion Clothing Website",
    subdescription: "With Admin Panel to manage products listing and automatic Invoice generation",
    tech: ["React", "MERN", "RAZORPAY"],
    live: "https://rupkala.shop",
    images: [aa, bb, cc,dd,ee,ff,gg],
  },
];

const ProjectCard = ({ project, onClick }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
    );
  };

  // For Project 1, show only thumbnail (first image) without slider controls
  const isProject1 = project.id === 1;
  return (
    <div
      className="group bg-gradient-to-b from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
      onClick={() => onClick(project)}
    >
      <div className="h-48 relative overflow-hidden">
        <img
          src={isProject1 ? ss : project.images[currentImageIndex]}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>

        {/* Image navigation arrows - hide for Project 1 */}
        {!isProject1 && project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full p-1 hover:bg-black/70 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full p-1 hover:bg-black/70 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </>
        )}

        {/* Dots indicator - hide for Project 1 */}
        {!isProject1 && project.images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1">
            {project.images.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full ${
                  index === currentImageIndex ? "bg-white" : "bg-white/50"
                }`}
              ></div>
            ))}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-between">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors duration-300"
            >
             Website <ExternalLink size={16} className="ml-1" />
            </a>
          ) : project.liveapp && project.liveweb ? (
            <div className="flex space-x-4">
              <a
                href={project.liveapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors duration-300"
              >
                App <ExternalLink size={16} className="ml-1" />
              </a>
              <a
                href={project.liveweb}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-300"
              >
                Web <ExternalLink size={16} className="ml-1" />
              </a>
              <a
                href={project.interncert}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-300"
              >
                Intern Certificate <ExternalLink size={16} className="ml-1" />
              </a>
            </div>
          ) : (
            <span className="text-gray-400 italic ml-13">
              Coming soon on PlayStore
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
    );
  };

  // Close modal when clicking outside content
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Check if it's Project 1 to show mobile frame
  const isProject1 = project.id === 1;

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-slate-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
        <div className="sticky top-0 bg-slate-900 flex justify-between items-center p-4 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">{project.title}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Mobile frame for Project 1 */}
        {isProject1 ? (
          <div className="p-6 flex flex-col items-center">
            <div className="relative mb-8 mx-auto">
              {/* Mobile device frame - made bigger */}
              <div className="relative w-120 h-[1000px] mx-auto scale-75 -mt-50 -mb-30">
                <div className="absolute inset-0 rounded-[40px] border-4 border-gray-800 shadow-xl"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-gray-800 rounded-b-lg z-10"></div>
                <div className="absolute inset-1 rounded-[32px] overflow-hidden bg-black">
                  <img
                    src={project.images[currentImageIndex]}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Navigation arrows inside mobile frame */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute scale-175 left-2 top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full p-1 hover:bg-black/70 transition-colors z-20"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-white"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute scale-175 right-2 top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full p-1 hover:bg-black/70 transition-colors z-20"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-white"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Dots indicator below mobile frame */}
              {project.images.length > 1 && (
                <div className="flex justify-center space-x-2 mt-4">
                  {project.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-3 w-3 rounded-full ${
                        index === currentImageIndex ? "bg-white" : "bg-white/50"
                      }`}
                    ></button>
                  ))}
                </div>
              )}
            </div>

            {/* Description and tags below mobile frame */}
            <div className="w-full">
              <p className="text-gray-300 mb-6">{project.description}</p>
              {project.subdescription && (
                <p className="text-gray-300 mb-6">{project.subdescription}</p>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Regular modal for other projects */
          <>
            <div className="relative h-80 md:h-96">
              <img
                src={project.images[currentImageIndex]}
                alt={project.title}
                className="w-full h-full object-cover"
              />

              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/70 rounded-full p-2 hover:bg-black transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/70 rounded-full p-2 hover:bg-black transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-3 w-3 rounded-full ${
                      index === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-300 mb-6">{project.description}</p>
              {project.subdescription && (
                <p className="text-gray-300 mb-6">{project.subdescription}</p>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ProjectsShowcase = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20 px-6 relative min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Freelanced projects and Internship projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={handleProjectClick}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default ProjectsShowcase;
