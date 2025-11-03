"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";


export default function Organizations() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqGridRef = useRef(null);

  const faqItems = [
    {
      question: "What is the ScaffoldingGen CLI Tool?",
      answer:
        "The ScaffoldingGen CLI Tool is a command-line interface tool designed to help developers quickly generate project scaffolding and boilerplate code.",
    },
    {
      question: "How do I install the ScaffoldGen CLI Tool?",
      answer:
        "You can install the ScaffoldGen CLI Tool using npm or yarn. Simply run 'npm install -g scaffoldgen-cli' or 'yarn global add scaffoldgen-cli'.",
    },
    {
      question: "What features does the ScaffoldGen CLI Tool have?",
      answer:
        "The tool includes features like project templates, custom scaffolding, automated setup, and support for multiple frameworks.",
    },
    {
      question: "How do I contribute to the Scarfolding CLI tool?",
      answer:
        "You can contribute by visiting our GitHub repository, submitting pull requests, reporting issues, or improving documentation.",
    },
    {
      question: "Is the ScaffoldGen CLI tool free to use?",
      answer:
        "Yes, the ScaffoldGen CLI tool is completely free and open-source under the MIT license.",
    },
    {
      question: "Where can I get support?",
      answer:
        "You can get support through our community Discord, GitHub discussions, or by checking our comprehensive documentation.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const boxStyle = {
    backgroundColor: "#0B0B0A",
    boxShadow: "inset -150px 0 80px -40px #371D0F",
  };

  // Custom class for organization box hover effect (kept the same great pop)
  const organizationBoxHoverClass =
    "transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:border-white/50 border border-transparent";

  // Custom class for FAQ box hover effect
  const faqBoxHoverClass =
    "hover:shadow-lg hover:border-[#696969] transition-all duration-300 ease-in-out hover:scale-[1.01]";

  // NEW: Title pop-up class
  const titlePopUpClass =
    "transition-all duration-300 hover:text-white hover:scale-105 cursor-default inline-block";

  useEffect(() => {
    function handleClickOutside(event) {
      if (faqGridRef.current && !faqGridRef.current.contains(event.target)) {
        setOpenIndex(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Organizations Section */}
        <div className="text-center mb-16 mt-[-70]">
          {/* UPDATED: Organization Title Pop-Up Effect */}
          <motion.h2
          initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100}}

            className={`text-[#D6D2CD] text-3xl font-bold mb-8 ${titlePopUpClass}`}
          >
            Organizations
          </motion.h2>

          <motion.div
          initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.3 }}
         className="flex justify-center">
            {/* Resourcio Community Box Hover Effect (Pop Up) */}
            <div
              className={`rounded-lg p-8 w-64 text-center ${organizationBoxHoverClass}`}
              style={boxStyle}
            >
              <div className="w-12 h-12 rounded-lg border-2 border-white/30 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                {/* --- REPLACED SVG WITH IMAGE 2 --- */}
                <img
                  // FIX: Changed .png to .jpg to match the uploaded filename (Resourcio.jpg)
                  src="/Resourcio.jpg"
                  alt="Resourcio Community Logo"
                  className="w-full h-full object-cover"
                />
                {/* ---------------------------------- */}
              </div>

              <motion.p
              initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", delay: 0.5 }} className="text-[#D6D2CD] text-lg font-medium">
                Resourcio Community
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.8 }} className="text-center mb-12">
          {/* UPDATED: FAQ Title Pop-Up Effect */}
          <h2
            className={`text-[#D6D2CD] text-4xl font-bold ${titlePopUpClass}`}
          >
            FAQ
          </h2>
        </motion.div>

        {/* FAQ Grid */}
        <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          ref={faqGridRef}
        >
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`rounded-lg p-5 cursor-pointer transition-all duration-300 ${faqBoxHoverClass}`}
              style={
                openIndex === index
                  ? {
                      ...boxStyle,
                      borderColor: "#696969",
                      border: "1px solid #696969",
                    }
                  : boxStyle
              }
              onClick={() => toggleAccordion(index)}
            >
              <div className="flex items-start justify-between">
                <h3
                  className={`text-base font-medium pr-4 flex-1 transition-colors duration-300 ${
                    openIndex === index
                      ? "text-[#696969]"
                      : "text-[#D6D2CD] hover:text-[#696969]"
                  }`}
                >
                  {item.question}
                </h3>
                <svg
                  className={`w-5 h-5 text-[#D6D2CD] transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180 text-[#696969]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48 mt-4" : "max-h-0"
                }`}
              >
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
