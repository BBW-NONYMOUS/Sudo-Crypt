import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "QR Attendance System", tech: "Python, Tkinter, OpenCV" },
  { title: "Portfolio Website", tech: "React, Tailwind, Framer Motion" },
  { title: "E-commerce API", tech: "Node, Express, MongoDB" },
];

const Projects = () => (
  <div className="py-20 px-6 max-w-6xl mx-auto text-center">
    <h2 className="text-4xl font-bold mb-8 text-cyan-400">Projects</h2>
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
      {projects.map((p, i) => (
        <motion.div 
          key={i}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-cyan-500/30 transition"
        >
          <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
          <p className="text-gray-400">{p.tech}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Projects;
