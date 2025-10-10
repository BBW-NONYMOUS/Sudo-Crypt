import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/Sudo.jpg";

const Home = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-[90vh] px-6 md:px-20 text-center md:text-left">
      {/* === Left: Text Section === */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-cyan-400">
          Hi, I'm <span className="text-white">Sudo</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gray-300 max-w-md mx-auto md:mx-0"
        >
          A passionate Full Stack Developer who loves building modern, responsive,
          and animated web applications using React, Node.js, and Tailwind CSS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex justify-center md:justify-start gap-4 mt-6"
        >
          <a
            href="/projects"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg font-medium shadow-md transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="border border-cyan-500 hover:bg-cyan-500 hover:text-white text-cyan-400 px-5 py-2 rounded-lg font-medium transition"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* === Right: Profile Image === */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex justify-center mt-10 md:mt-0"
      >
        <div className="relative w-60 h-60 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-500 shadow-lg shadow-cyan-500/20">
          <img
            src={profileImg}
            alt="Profile"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
