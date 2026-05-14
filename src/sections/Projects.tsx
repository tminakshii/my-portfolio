import {projects} from '../data/projects'
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Code2 } from "lucide-react";

const Projects = () => {
type Project = {
  title: string;
  description: string;
  tech: string[];
  details: string[];
};

const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div id="projects" className="py-20 px-6 bg-black text-white">
      
      <h2 className="text-4xl font-bold text-center mb-4">
  Projects
</h2>

<p className="text-gray-500 text-center mb-12">
  Some of the key applications I’ve worked on
</p>

      <div className="grid md:grid-cols-3 gap-8">
        {projects?.map((project, index) => (
          <div
          key={index}
onClick={() => setSelectedProject(project)}
  className="cursor-pointer bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-purple-500 hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-3">
              {project?.title}
            </h3>

            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project?.tech?.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-800 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

<AnimatePresence>
  {selectedProject && (
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedProject(null)}
    >
      <motion.div
        className="bg-gray-900 p-6 rounded-2xl max-w-lg w-full relative border border-gray-800"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProject(null)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-3">
          {selectedProject.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-4">
          {selectedProject.description}
        </p>

        {/* Details */}
        <div className="space-y-3 mb-5">
          {selectedProject.details?.map((item: string, i: number) => (
            <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple-500"></span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            <Code2 size={16} /> Tech Stack
          </h4>

          <div className="flex flex-wrap gap-2">
            {selectedProject.tech.map((tech: string, i: number) => (
              <span
                key={i}
                className="text-xs bg-gray-800 px-3 py-1 rounded-full border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
};

export default Projects;
