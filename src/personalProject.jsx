import React, { useState } from "react";
import { Github, ExternalLink, X } from "lucide-react";
import img1 from "./assets/aws/img1.png";
import img2 from "./assets/aws/img2.png";
import img3 from "./assets/aws/img3.png";
import img4 from "./assets/aws/img4.png";
import img5 from "./assets/aws/img5.png";
import img6 from "./assets/aws/img6.png";
import mm from "./assets/unimedia/mm.png";
import nn from "./assets/unimedia/nn.png";
import oo from "./assets/unimedia/oo.png";
import pp from "./assets/unimedia/pp.png";
import a from "./assets/bitshare/a.png";
import b from "./assets/bitshare/b.png";
import c from "./assets/bitshare/c.png";
import d from "./assets/quickshop/d.png";
import e from "./assets/quickshop/e.png";
import f from "./assets/quickshop/f.png";
import g from "./assets/quickshop/g.png";
const projects = [
  {
    id: 1,
    title: "Serverless Expense Tracker Application (SAM CLI)",
    description:
      " A serverless expense Event Driven tracking system with automated validation and budget limit checks.",
    subdescription:
      "Automated monthly reporting with Lambda and SNS, enforced secure event-driven processing using IAM roles and EventBridge, and improved fault tolerance with SQS dead-letter queues to minimize data loss.",
    tech: ["AWS Lambda", "SNS", "SQS", "EventBridge"],
    github: "https://github.com/surajkumar0123/aws-serverless",
    live: "https://bitshare-pzgk.vercel.app/",
    images: [img1, img2, img3, img4, img5, img6],
  },
  {
    id: 2,
    title: "Unimedia",
    description:
      "Online learning platform connecting students, teachers, and peers with real-time updates and groups",
    subdescription:
      "Developed a secure three-tier role-based system with real-time collaboration features and a responsive, performance-optimized admin dashboard.",
    tech: ["React", "MERN", "Chart.js", "Socket.io"],
    github: "https://github.com/surajkumar0123/unimedia",
    live: "https://unimedia-five.vercel.app/",
    images: [mm, nn, oo, pp],
  },
  {
    id: 3,
    title: "Bitshare",
    description:
      " S3-backed file storage sharing platform with secure uploads, previews, and role-based access",
    subdescription:
      " Integrated AWS S3 with presigned URLs for secure uploads/downloads,with modern Next.js + TypeScript UI with upload, progress tracking, search/filter",
    tech: ["Aws Sdk", "S3", "Next JS", "Clerk"],
    github: "https://github.com/surajkumar0123/bitshare",
    live: "https://bitshare-one.vercel.app/",
    images: [a, b, c],
  },
  {
    id: 4,
    title: "Quickshop",
    description:
      "E-commerce platform with secure authentication, advanced search, and Stripe checkout",
    subdescription:
      "Built a full-stack MERN e-commerce platform with multi-category listings, secure Stripe payments, and optimized APIs for fast, reliable performance.",
    tech: ["React", "MERN", "STRIPE", "Tailwind CSS"],
    github: "https://github.com/surajkumar0123/quickshop",
    live: "https://unimedia-u5s6.vercel.app/",
    images: [d, e, f, g],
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

  return (
    <div
      className="group bg-gradient-to-b from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
      onClick={() => onClick(project)}
    >
      <div className="h-48 relative overflow-hidden">
        <img
          src={project.images[currentImageIndex]}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>

        {/* Image navigation arrows */}
        {project.images.length > 1 && (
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
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors duration-300"
          >
            Code <Github size={16} className="ml-1" />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors duration-300"
          >
            Demo <ExternalLink size={16} className="ml-1" />
          </a>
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

        <div className="relative flex items-center justify-center bg-black min-h-80 md:min-h-96">
          <img
            src={project.images[currentImageIndex]}
            alt={project.title}
            className="max-w-full max-h-80 md:max-h-96 object-contain"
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
          <p className="text-gray-300 mb-6">{project.subdescription}</p>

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

          <div className="flex space-x-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <Github size={18} className="mr-2" /> View Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <ExternalLink size={18} className="mr-2" /> Live Demo
            </a>
          </div>
        </div>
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
    <section id="projects" className="-mt-35 px-6 relative min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Personal projects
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
