import React from "react";
import { motion } from "motion/react";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-8 text-white">
      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{
          type: "spring",
          stiffness: 60,
        }}
        className="flex items-center"
      >
        <img src="./logo.png" alt="logo" className=" h-10" />
      </motion.div>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          type: "spring",
          stiffness: 60,
        }}
        className="flex items-center space-x-8"
      >
        <a href="#" className="hover:underline">
          Home
        </a>
        <a href="#" className="hover:underline">
          Stays
        </a>
        <a href="#" className="hover:underline">
          Experiences
        </a>
        <a href="#" className="hover:underline">
          Services
        </a>
      </motion.div>
      <motion.div
        initial={{ x: 200 }}
        animate={{ x: 0 }}
        transition={{
          type: "spring",
          stiffness: 60,
        }}
        className="flex items-center space-x-4"
      >
        <button className="px-4 py-2">Sign In</button>
        <button className="px-4 py-2 text-white bg-[#07380A] rounded-md">
          Register
        </button>
      </motion.div>
    </nav>
  );
};

export default Navbar;
