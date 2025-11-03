"use client";

import React from "react";
import { motion } from "framer-motion";

const contributors = [
  {
    name: "Debalina Das",
    role: "Core Contributor",
    img: "/DebalinaDas.jpg",
  },
  {
    name: "Sunu Das",
    role: "Contributor",
    img: "/sunu.jpg",
  },
  {
    name: "Rishika Das",
    role: "Contributor",
    img: "/RishikaDas.jpg",
  },
  {
    name: "Brishti Das",
    role: "Contributor",
    img: "/BrishtiDas.jpg",
  },
  {
    name: "Jyotsna Das",
    role: "Contributor",
    img: "/JyotsnaDas.jpg",
  },
];

export default function ContributorsSection() {
  return (
    <div className="min-h-screen bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="cursor-pointer text-4xl md:text-3xl font-bold text-[#D6D2CD] text-center mb-16 mt-20"
        >
          Major Contributors
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {contributors.map((contributor, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative rounded-lg overflow-hidden cursor-pointer group"
              style={{
                background:
                  "linear-gradient(135deg, rgba(139, 92, 48, 0.3) 0%, rgba(0, 0, 0, 0.9) 100%)",
              }}
            >
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-6 h-64 flex flex-col items-center justify-between"
              >
                {/* Avatar with image */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative"
                >
                  <div className="w-35 h-35 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center border-2 border-gray-600 overflow-hidden">
                    <img
                      src={contributor.img}
                      alt={contributor.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to icon if image fails to load
                        e.target.style.display = "none";
                        e.target.nextElementSibling.style.display = "block";
                      }}
                    />
                    {/* Fallback User icon */}
                    <svg
                      className="w-14 h-14 text-gray-400 hidden"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>

                  {/* Small icon badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-600">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* Name and role */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {contributor.name}
                  </h3>
                  <p className="text-gray-400 text-xs">{contributor.role}</p>
                </div>
              </motion.div>

              {/* Hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
