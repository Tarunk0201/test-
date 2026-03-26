import React from "react";
import Navbar from "./Navbar";
import { motion } from "motion/react";

const Stays = () => {
  const locations = [
    {
      title: "Discover Coastal Bliss in Goa",
      image: "./01.png",
    },
    {
      title: "Experience Grand Living in Dubai",
      image: "./02.png",
    },
    {
      title: "Kerala: Nature's Calm, Your Comfort",
      image: "./03.png",
    },
    {
      title: "Mumbai: Stay in the Heart of Glamour",
      image: "./04.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar page="stays" />
      <div className="container mx-auto px-4 py-16 text-start">
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 20 }}
          transition={{
            type: "spring",
            stiffness: 60,
          }}
          className="relative inline-block"
        >
          <h1 className="text-5xl font-bold relative z-10">
            EXPERIENCE LUXURY,
            <br />
            STAY WITH <span className="text-[#07380A]">GREEN DOOR</span>
          </h1>
          <span className="absolute -top-10 -right-20 text-gray-100 text-9xl font-extrabold z-0">
            Explore
            <img
              src="./line.png"
              alt="Explore"
              className="absolute left-30 h-6 mt-3"
            />
          </span>
        </motion.div>

        <motion.div
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          transition={{
            type: "spring",
            stiffness: 60,
          }}
          className="mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        >
          {locations.map((location, index) => (
            <div
              key={index}
              className="relative h-96 rounded-lg bg-cover bg-center text-white shadow-lg transform hover:scale-105 transition-transform duration-300"
              style={{ backgroundImage: `url(${location.image})` }}
            >
              <div className="absolute inset-0 bg-black opacity-40 rounded-lg"></div>
              <div className="relative z-10 flex items-end h-full p-4">
                <h3 className="text-xl font-bold">{location.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Stays;
