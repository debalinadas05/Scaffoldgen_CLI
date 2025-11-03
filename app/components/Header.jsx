"use client";
import React from "react";
import { motion } from "motion/react";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center bg-black text-center text-white pt-24 pb-[150px]">
      {/* Optional orange glow at top */}
      <div className="absolute top-0 w-[400px] h-[200px] bg-[#FA6C25] opacity-20 blur-[150px] rounded-full"></div>

      {/* Title */}
      <motion.h1
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className="
          w-fit h-fit text-4xl logo font-black text-[#FA6C25] leading-normal opacity-100 mt-15 mb-4
          transform transition-all duration-300 ease-in-out cursor-pointer
          hover:scale-[1.03] hover:text-[#FF8A4C] 
        "
      >
        ScaffoldGen
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="
          cursor-pointer w-full max-w-2xl mt-6 text-base md:text-lg font-normal leading-relaxed tracking-normal text-[#D6D2CD] text-center mb-8 opacity-100
          transition-colors duration-300
          hover:text-neutral-500 
        "
      >
        A powerful command-line interface tool for developers, designed to
        streamline your workflow and boost your productivity
      </motion.p>

      {/* Buttons - SMOOTH HOVER EFFECT APPLIED */}
      {/* Buttons - SMOOTH HOVER EFFECT APPLIED */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-9 cursor-pointer **relative z-20**">
        {/* Linux Button - Smooth Pop-up */}
        <motion.button
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="
            cursor-pointer w-[206px] h-[51px] px-4 py-2 rounded-lg bg-[#FA6C25] font-medium text-white 
            transform transition-all duration-300 ease-in-out  /* Added ease-in-out for certainty */
            hover:scale-[1.05] hover:shadow-lg hover:shadow-[#FA6C25]/40 
          "
        >
          Download for Linux
        </motion.button>

        {/* Windows Button - Smooth Pop-up */}
        <motion.button
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="
            cursor-pointer w-[240px] h-[51px] px-4 py-2 rounded-lg bg-[#4E230D] border-2 border-[#FA6C25] font-medium text-white 
            transform transition-all duration-300 ease-in-out  /* Added ease-in-out for certainty */
            hover:scale-[1.05] hover:shadow-lg hover:shadow-[#FA6C25]/30 
          "
        >
          Download for Windows
        </motion.button>
      </div>
      {/* ===== Arc Container with About Section ===== */}
      {/* FIX: Increased mt-[140px] margin to push the entire block down below the buttons. */}
      {/* The arch's top edge now sits roughly where the buttons are. */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="relative mt-[180px] w-full h-auto"
      >
        {/* Arc Glow Effect - POSITIONED TO START HERE */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center w-full h-[600px]">
          <div className="absolute bottom-0 w-[900px] h-[450px] rounded-[50%] bg-gradient-to-r from-[#FA6C25] via-[#ffd08a] to-[#FA6C25] blur-[180px] opacity-70"></div>
          <div className="absolute bottom-0 w-[900px] h-[500px] rounded-[50%] border-t-[12px] border-[#c5660e] shadow-[0_0_60px_20px_#fa6c25b2]"></div>
          <div className="absolute bottom-0 w-[900px] h-[500px] rounded-[500%] border-t-[8px] border-[#ffeba4] opacity-200 blur-[5px] shadow-[0_0_25px_10px_#eb783f]"></div>
          <div className="absolute bottom-0 w-[1100px] h-[500px] rounded-[50%] bg-gradient-to-r from-[#FA6C25]/40 via-[#FA6C25]/20 to-[#FA6C25]/40 blur-[200px] opacity-60"></div>
        </div>

        {/* Small backlight behind card */}
        <div className="absolute hidden lg:block left-1/2 transform -translate-x-1/2 translate-x-[360px] top-[140px] lg:top-[150px] w-[260px] h-[260px] rounded-[28px] pointer-events-none z-0">
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-l from-[#4b2308]/90 to-[#8a3d11]/60 blur-[24px] opacity-96"></div>
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-l from-transparent via-[#FA6C25]/45 to-transparent blur-[80px] opacity-85"></div>
        </div>

        {/* 1. Main Container: Responsive Width and Centering (About Section) */}
        {/* Adjusted padding slightly for compactness while maintaining visual balance */}
        <div
          className="
            relative 
            w-full 
            max-w-5xl md:max-w-6xl 
            mx-auto 
            py-8 md:py-5   /* Reverted to more balanced padding */
            bg-[#111111] 
            rounded-xl 
            z-10
          "
        >
          {/* Top Outer Glow (Orange Glow at the top of the card) */}
          <div className="absolute inset-x-0 -top-10 h-24 bg-gradient-to-t from-transparent to-[#FA6C25]/40 blur-3xl pointer-events-none"></div>

          {/* Inner Content Wrapper: Stack on Mobile, Flex on Desktop */}
          <div
            className="
              flex 
              flex-col-reverse md:flex-row 
              items-center 
              justify-between 
              p-6 md:p-10 lg:p-12 
              relative z-20
            "
          >
            {/* Left side - About Content (Takes full width on all screens) */}
            <div
              className="
                w-full md:w-1/2 
                pr-0 md:pr-10
                text-center md:text-left 
                mt-4 md:mt-0
              "
            >
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="text-3xl lg:text-4xl cursor-pointer font-bold text-[#FA6C25] mb-3"
              >
                About ScaffoldGen CLI
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="text-[#D6D2CD] cursor-pointer mb-4 text-base leading-relaxed"
              >
                ScaffoldGen CLI is a developer-focused command-line tool built
                to simplify project creation, component generation, and
                configuration. It’s designed to help you scaffold full
                applications faster, maintain consistency across teams, and
                boost productivity with smart automation features.
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.8 }}
                className="
  mt-1 px-5 py-2 bg-[#FA6C25] text-white text-base font-medium rounded-lg 
  transform transition-all duration-300 ease-in-out cursor-pointer
  hover:bg-[#ff7a37] 
  hover:scale-[1.05] hover:shadow-lg hover:shadow-[#FA6C25]/40
"
              >
                Learn More
              </motion.button>
            </div>

            {/* Right side - Image (Moves to the top on mobile) */}
            <div
              className="
                w-full md:w-1/2 
                flex justify-center md:justify-start
              "
            >
              {/* Responsive Image Container */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="
                  w-full max-w-sm sm:max-w-md md:w-full md:max-w-[320px] 
                  h-auto aspect-[4/3] 
                  rounded-lg overflow-hidden bg-[#0A0A0A]
                  mt-4 md:mt-0
                "
              >
                <img
                  src="/image.png"
                  alt="ScaffoldGen CLI"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Subtle horizontal glow under the card (Re-positioned responsively) */}
          <div
            className="
              absolute 
              bottom-0 
              left-1/2 
              transform -translate-x-1/2 
              w-full max-w-lg md:max-w-xl 
              h-16 
              pointer-events-none 
              z-0
            "
          >
            <div className="absolute inset-0 rounded-[16px] bg-gradient-to-t from-[#FA6C25]/32 to-transparent blur-[56px] opacity-85"></div>
          </div>
        </div>
      </motion.div>

      {/* ===== Latest Download & Latest Release Section ===== */}
      <section className="relative mt-20 w-[90%] max-w-[1100px] flex flex-col md:flex-row justify-between gap-10 text-left">
        {/* Latest Download */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex-1"
        >
          <h2 className="text-xl font-semibold mb-2 text-white cursor-pointer">
            Latest Download
          </h2>
          <p className="text-[#D6D2CD] cursor-pointer text-sm leading-relaxed mb-4 max-w-full md:max-w-[90%]">
            Get the newest version of our CLI tool for Linux with all the latest
            features and improvements.
          </p>
          <button
            className="px-4 py-2 bg-[#FA6C25] text-white text-sm font-medium rounded-md hover:bg-[#ff7a37] transition transform transition-all duration-300 ease-in-out cursor-pointer
  hover:bg-[#ff7a37] 
  hover:scale-[1.05] hover:shadow-lg hover:shadow-[#FA6C25]/40"
          >
            Download for Linux
          </button>
        </motion.div>

        {/* Latest Release */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex-1 mt-8 md:mt-0 md:pl-6"
        >
          <h2 className="text-xl font-semibold mb-2 text-white cursor-pointer ">
            Latest Release
          </h2>
          <p className="text-[#D6D2CD] text-sm leading-relaxed mb-4 cursor-pointer max-w-full md:max-w-[90%]">
            Explore the latest updates and new features added in the most recent
            ScaffoldGen release.
          </p>
          <button
            className="px-4 py-2 transform transition-all duration-300 ease-in-out cursor-pointer
  hover:bg-[#ff7a37] 
  hover:scale-[1.05] hover:shadow-lg hover:shadow-[#FA6C25]/40 bg-[#FA6C25] text-white text-sm font-medium rounded-md hover:bg-[#ff7a37] transition"
          >
            View Latest Release
          </button>
        </motion.div>
      </section>
    </main>
  );
}
