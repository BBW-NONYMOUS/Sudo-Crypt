import React from "react";
import { motion } from "framer-motion";

const About = () => (
  <div className="py-20 px-6 max-w-5xl mx-auto text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6 }}
      className="text-4xl font-bold mb-6 text-cyan-400"
    >
      About Me
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      transition={{ delay: 0.3 }}
      className="text-gray-300 leading-relaxed"
    >
      It's Me Sudo your Assistant Dev to your project, i thankful for the
       Glory of God to give this Knowledge 
      and Strength for Outstanding Young Challenger, It's me again Sudo your assistant Dev
    </motion.p>
  </div>
);

export default About;
