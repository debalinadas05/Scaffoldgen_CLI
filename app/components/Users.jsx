"use client";
import React from 'react';
import { motion } from "motion/react";


export default function GlobalUsersSection() {
  
  // ===================================================
  // 1. CountingNumber Component (Utility)
  // ===================================================
  const CountingNumber = ({ maxCount, duration = 2000 }) => {
    const [count, setCount] = React.useState(0);
    const countRef = React.useRef(count);

    React.useEffect(() => {
      let startTimestamp;
      
      // Determine the final number from the string (e.g., '10K' -> 10000)
      const finalCount = parseInt(maxCount.replace('K', '000'), 10);
      
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = timestamp - startTimestamp;
        
        // Calculate the current number based on time passed
        const currentCount = Math.min(
          finalCount,
          Math.floor((progress / duration) * finalCount)
        );

        // Update the state only if the component is mounted (using ref)
        if (countRef.current !== finalCount) {
            setCount(currentCount);
        }

        if (progress < duration) {
          window.requestAnimationFrame(step);
        } else if (countRef.current !== finalCount) {
             // Ensure it hits the final count precisely
             setCount(finalCount);
        }
      };

      window.requestAnimationFrame(step);
      
      // We don't need a heavy cleanup, as requestAnimationFrame handles itself well.
    }, [maxCount, duration]);

    // Format the number back to "10K" or "25K"
    const displayValue = count >= 1000 ? `${Math.round(count / 100) / 10}K` : count;

    return <span>{displayValue}</span>;
  };
  // ===================================================
  
  return (
    <div className="min-h-screen bg-black px-6 py-12 relative overflow-hidden">
      {/* Glow Effect - Outside Left Corner */}
      <div
        className="absolute top-32 left-0 w-72 h-72 opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: '#C68564' }}
      />
      
      <div className="max-w-7xl mx-auto relative">
        {/* Section Label */}
        <motion.p 
         initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-white text-xs mb-3 mt-[-50] cursor-pointer">Our Solutions</motion.p>
        
        {/* Main Heading */}
        <motion.h1
         initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }} className="text-[#D6D2CD] text-3xl font-bold cursor-pointer mb-8">Global Users</motion.h1>
        
        {/* Rounded Background Box */}
        <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", delay: 0.5 }} 
          className="w-full cursor-pointer h-96 rounded-3xl relative overflow-hidden"
          style={{ backgroundColor: '#2B2623' }}
        >
          {/* Shadow Effect Element - Top Right Corner */}
          <div
            className="absolute top-0 right-0 w-64 h-64 opacity-30 blur-3xl pointer-events-none"
            style={{ backgroundColor: '#C68564' }}
          />
          
          {/* Shadow Effect Element - Left Side Inside */}
          <div
            className="absolute top-1/3 left-0 w-48 h-48 opacity-25 blur-3xl pointer-events-none"
            style={{ backgroundColor: '#C68564' }}
          />
          
          {/* 10K Active Projects Card - Left */}
          <motion.div
           initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.8 }}
         className="absolute left-100 top-16 z-30">
            <div className="bg-white rounded-xl p-3 w-36 shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFD4B8' }}>
                  <img src="/box.png" alt="Icon" className="w-4 h-4" />
                </div>
                <div className="h-8 flex-1 ml-2">
                  <img src="/Vector7751.png" alt="Chart" className="w-full h-full object-contain" />
                </div>
              </div>
              
              {/* === ANIMATED 10K TEXT === */}
              <div className="text-3xl font-bold text-black mb-1">
                <CountingNumber maxCount="10K" duration={1500} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-500" style={{ fontSize: '10px' }}>Active Projects</span>
                <div className="flex items-center gap-1 text-green-500 font-medium" style={{ fontSize: '10px' }}>
                  <img src="/trend-up.png" alt="Up" className="w-2 h-2" />
                  <span>2.4%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 25K Total Projects Card - Right */}
          <motion.div
          initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.8 }}
         className="absolute right-100 top-55 z-30">
            <div className="bg-white rounded-xl p-3 w-36 shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFD4B8' }}>
                  <img src="/box.png" alt="Icon" className="w-4 h-4" />
                </div>
                <div className="h-8 flex-1 ml-2">
                  <img src="/vector7751.png" alt="Chart" className="w-full h-full object-contain" />
                </div>
              </div>
              
              {/* === ANIMATED 25K TEXT === */}
              <div className="text-3xl font-bold text-black mb-1">
                <CountingNumber maxCount="25K" duration={2000} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-500" style={{ fontSize: '10px' }}>Total Projects</span>
                <div className="flex items-center gap-1 text-green-500 font-medium" style={{ fontSize: '10px' }}>
                  <img src="/trend-up.png" alt="Up" className="w-2 h-2" />
                  <span>5.2%</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Phone Images Container */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-12">
            {/* Phone 1 - Far Left (smallest, back) */}
            <div className="relative z-0">
              <img src="/5.png" alt="Phone 1" className="h-64 w-auto opacity-60" />
            </div>
            
            {/* Phone 2 - Left (medium) */}
            <div className="relative z-10">
              <img src="/2.png" alt="Phone 2" className="h-80 w-auto opacity-80" />
            </div>
            
            {/* Phone 3 - Center (largest, front) */}
            <div className="relative z-20">
              <img src="/1.png" alt="Phone 3" className="h-90 w-auto" />
            </div>
            
            {/* Phone 4 - Right (medium) */}
            <div className="relative z-10">
              <img src="/4.png" alt="Phone 4" className="h-80 w-auto opacity-80" />
            </div>
            
            {/* Phone 5 - Far Right (smallest, back) */}
            <div className="relative z-0">
              <img src="/3.png" alt="Phone 5" className="h-64 w-auto opacity-60" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}