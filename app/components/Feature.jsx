"use client";
import React from "react";
import { motion } from "motion/react";

export default function Feature() {
  return (
    <motion.div // <--- FIXED: Changed <div> to <motion.div>
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      className=" cursor-pointer min-h-screen flex items-center justify-center p-4 relative bg-black overflow-hidden"
    >
      {/* UPLIFTED DIAGONAL GLOW - TOP LEFT to CENTER */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          left: "45%",
          top: "38%", // moved higher
          transform: "translate(-22rem, -14rem) rotate(-10deg)",
          width: "860px", // larger
          height: "860px",
          borderRadius: "50%",
          filter: "blur(140px)",
          opacity: 0.3,
          background:
            "radial-gradient(circle at 20% 30%, rgba(255,150,50,1), rgba(255,110,20,0.65) 30%, rgba(255,100,10,0.3) 55%, transparent 80%)",
        }}
      />

      {/* UPLIFTED DIAGONAL GLOW - CENTER to BOTTOM RIGHT */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          left: "55%",
          top: "48%", // slightly higher
          transform: "translate(8rem, 4rem) rotate(15deg)",
          width: "820px", // larger
          height: "720px",
          borderRadius: "50%",
          filter: "blur(130px)",
          opacity: 0.27,
          background:
            "radial-gradient(circle at 70% 50%, rgba(255,150,50,1), rgba(255,110,20,0.65) 28%, rgba(255,100,10,0.25) 50%, transparent 80%)",
        }}
      />

      {/* Horizontal lines */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.3 }}
        className="flex gap-35 flex-wrap justify-center relative z-10"
      >
        <img
          src="/Line506.png"
          alt="Image 1"
          className="
            w-65 
            transform transition-all duration-300 ease-in-out cursor-pointer
            /* CORRECTED: Use custom box-shadow for a true glow effect */
            hover:shadow-[0_0_15px_5px_#FA6C25] /* Wide orange glow */
            hover:scale-105 
          "
        />
        <img
          src="/Line506.png"
          alt="Image 2"
          className="
            w-65
            transform transition-all duration-300 ease-in-out cursor-pointer
            /* CORRECTED: Use custom box-shadow for a true glow effect */
            hover:shadow-[0_0_15px_5px_#FA6C25] /* Wide orange glow */
            hover:scale-105 
          "
        />
      </motion.div>

      {/* Vertical lines */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.5 }}
        className="flex flex-col gap-35 absolute inset-0 items-center justify-center z-10"
      >
        <img src="/Line505.png" alt="Image 3" className="h-65 w-[2]" />
        <img src="/Line505.png" alt="Image 4" className="h-65 w-[2]" />
      </motion.div>

      {/* Center logo */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.7 }}
        className="absolute inset-0 flex items-center justify-center z-20"
      >
        <img src="/centerlogo.png" alt="Center logo" className="w-32 h-32" />
      </motion.div>

      {/* Top Left Feature - HOVER EFFECT ADDED */}
      <div className="
        absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 z-30 text-center max-w-xs
        transform transition-all duration-300 ease-in-out cursor-pointer
        hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,120,40,0.8)] /* Subtle orange glow and pop */
      ">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(255,120,40,0.7)]"
        >
          <img src="/Frame1.png" alt="Icon" className="w-10 h-10" />
        </motion.div>
        <h3 className="text-white text-xl font-bold mt-8 mb-2">
          Multi-Template & Multi-Language Support
        </h3>
        <p className="text-gray-400 text-sm">
          Enables developers to work across different technology stacks with a unified command interface.
        </p>
      </div>

      {/* Top Right Feature - HOVER EFFECT ADDED */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="
        absolute top-1/4 right-1/3 translate-x-1/2 -translate-y-1/2 z-30 text-center max-w-xs
        transform transition-all duration-300 ease-in-out cursor-pointer
        hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(80,140,255,0.8)] /* Subtle blue glow and pop */
      "
      >
        <div className="bg-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(80,140,255,0.6)]">
          <img src="/Frame2.png" alt="Icon" className="w-10 h-10" />
        </div>
        <h3 className="text-white text-xl font-bold mt-8 mb-2">
          Interactive Configuration & Prompting
        </h3>
        <p className="text-gray-400 text-sm">
          Provides a user-friendly experience and minimizes errors from manual configuration.
        </p>
      </motion.div>

      {/* Bottom Left Feature - HOVER EFFECT ADDED */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="
        absolute bottom-1/4 left-1/3 -translate-x-1/2 translate-y-1/2 z-30 text-center max-w-xs
        transform transition-all duration-300 ease-in-out cursor-pointer
        hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,90,90,0.8)] /* Subtle red glow and pop */
      "
      >
        <div className="bg-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(255,90,90,0.6)]">
          <img src="/Frame3.png" alt="Icon" className="w-10 h-10" />
        </div>
        <h3 className="text-white text-xl font-bold mt-8 mb-2">
          Component & Module Generation
        </h3>
        <p className="text-gray-400 text-sm">
          Significantly speeds up repetitive coding tasks and enforces best practices.
        </p>
      </motion.div>

      {/* Bottom Right Feature - HOVER EFFECT ADDED */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="
        absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 z-30 text-center max-w-xs
        transform transition-all duration-300 ease-in-out cursor-pointer
        hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,210,60,0.8)] /* Subtle yellow glow and pop */
      "
      >
        <div className="bg-yellow-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(255,210,60,0.6)]">
          <img src="/Frame4.png" alt="Icon" className="w-10 h-10" />
        </div>
        <h3 className="text-white text-xl font-bold mt-8 mb-2">
          Extensible Post-Processing Pipeline
        </h3>
        <p className="text-gray-400 text-sm">
          Delivers a fully functional, ready-to-code project immediately after generation.
        </p>
      </motion.div>
    </motion.div>
  );
}