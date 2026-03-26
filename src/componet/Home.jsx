import React from "react";
import Navbar from "./Navbar";
import { motion } from "motion/react";

const Home = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: "url('./home.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <Navbar />
      <div className="relative z-10 flex flex-col items-start justify-center min-h-screen p-8">
        <motion.div
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{
            type: "spring",
            stiffness: 60,
          }}
          className="max-w-2xl"
        >
          <h1 className="text-6xl font-medium leading-tight">
            Stay Quietly,
            <br />
            With No Worries
          </h1>
          <button className="px-8 py-3 mt-8 text-lg text-white border-2 border-white rounded-md">
            Explore Our Villa
          </button>
        </motion.div>
        <motion.div
          initial={{ x: 200 }}
          animate={{ x: 0 }}
          transition={{
            type: "spring",
            stiffness: 60,
          }}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 space-y-8 text-right"
        >
          <div>
            <p className="text-5xl font-bold">12k+</p>
            <p>Satisfied Visitors</p>
          </div>
          <div>
            <p className="text-5xl font-bold">4.5k+</p>
            <p>Amazing Tour</p>
          </div>
          <div>
            <p className="text-5xl font-bold">2k+</p>
            <p>Special Travel Trip</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          transition={{
            type: "spring",
            stiffness: 60,
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center bg-white text-black p-4 rounded-lg shadow-lg space-x-4"
        >
          <div className="flex flex-col">
            <label className="font-bold">Where</label>
            <input
              type="text"
              placeholder="Search destinations"
              className="border-none outline-none"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-bold">Where</label>
            <input
              type="text"
              placeholder="Search destinations"
              className="border-none outline-none"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-bold">Where</label>
            <input
              type="text"
              placeholder="Search destinations"
              className="border-none outline-none"
            />
          </div>
          <button className="p-3 text-white bg-[#07380A] rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
