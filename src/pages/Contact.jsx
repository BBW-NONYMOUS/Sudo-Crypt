import React from "react";
import { motion } from "framer-motion";

const Contact = () => (
  <div className="py-20 px-6 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }}
      className="text-4xl font-bold mb-6 text-cyan-400"
    >
      Contact Me
    </motion.h2>
    <motion.form 
      whileInView={{ opacity: 1 }}
      className="max-w-md mx-auto space-y-4"
    >
      <input className="w-full p-3 rounded bg-gray-800 text-white" placeholder="Name" />
      <input className="w-full p-3 rounded bg-gray-800 text-white" placeholder="Email" />
      <textarea className="w-full p-3 rounded bg-gray-800 text-white" rows="4" placeholder="Message" />
      <button className="bg-cyan-500 px-6 py-2 rounded hover:bg-cyan-600 transition">
        Send
      </button>
    </motion.form>
  </div>
);

export default Contact;
