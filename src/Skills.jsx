import { useState, useEffect } from 'react';
import { 
  Database, 
  Code, 
  Globe, 
  Smartphone, 
  Cloud,
  Cpu,
  Server,
  CloudCog,
  Braces,
  Cable,
  SmartphoneNfc,
  Zap,
  Layout,
  Flame,
  MessageCircle
} from 'lucide-react';

const Skills = () => {
  const [skills] = useState([
    {
      name: "Next.js",
      icon: Layout,
      category: "React Framework",
      color: "text-white"
    },
    {
      name: "Tailwind CSS",
      icon: Zap,
      category: "CSS Framework",
      color: "text-cyan-400"
    },
    {
      name: "Firebase",
      icon: Flame,
      category: "Backend Platform",
      color: "text-amber-500"
    },
    {
      name: "Socket.io",
      icon: MessageCircle,
      category: "Real-time Communication",
      color: "text-gray-300"
    },
    {
      name: "AWS",
      icon: CloudCog,
      category: "Cloud Platform",
      color: "text-orange-500"
    },
    {
      name: "MongoDB",
      icon: Database,
      category: "Database",
      color: "text-green-500"
    },
    {
      name: "Express",
      icon: Braces,
      category: "Backend Framework",
      color: "text-gray-300"
    },
    {
      name: "Node.js",
      icon: Cpu,
      category: "Runtime Environment",
      color: "text-green-600"
    },
    {
      name: "React",
      icon: Code,
      category: "Frontend Library",
      color: "text-blue-400"
    },
    {
      name: "React Native",
      icon: SmartphoneNfc,
      category: "Mobile Framework",
      color: "text-blue-300"
    },
    {
      name: "Expo",
      icon: Smartphone,
      category: "Development Platform",
      color: "text-gray-200"
    }
  ]);

  // Animation state
  const [animate, setAnimate] = useState(false);
  
  useEffect(() => {
    // Trigger animation after component mounts
    setAnimate(true);
  }, []);

  return (
    <section id="skills" className="py-20 px-6 bg-slate-900/50 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Skills & Expertise
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 transform ${
                  animate ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <Icon className={`${skill.color} mr-3`} size={24} />
                  <h3 className="text-white font-semibold">{skill.name}</h3>
                </div>
                <p className="text-gray-400 text-sm mt-2">{skill.category}</p>
              </div>
            );
          })}
        </div>
        
        {/* Additional information about your full-stack capabilities */}
        <div className="mt-16 text-center text-white">
          <h3 className="text-2xl font-semibold mb-6">Full-Stack Development Expertise</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="flex justify-center mb-4">
                <Server className="text-indigo-400" size={32} />
              </div>
              <h4 className="font-semibold mb-2">Backend Development</h4>
              <p className="text-gray-400 text-sm">
                Server, database, and application logic development with Node.js, Express, Firebase, and MongoDB
              </p>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="flex justify-center mb-4">
                <Globe className="text-indigo-400" size={32} />
              </div>
              <h4 className="font-semibold mb-2">Frontend Development</h4>
              <p className="text-gray-400 text-sm">
                Interactive and responsive web applications with React, Next.js, and Tailwind CSS
              </p>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="flex justify-center mb-4">
                <Smartphone className="text-indigo-400" size={32} />
              </div>
              <h4 className="font-semibold mb-2">Real-time & Mobile Apps</h4>
              <p className="text-gray-400 text-sm">
                Cross-platform mobile apps and real-time features with React Native, Expo, and Socket.io
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;