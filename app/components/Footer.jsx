import React from 'react';

export default function Footer() {

  // Utility function to simulate getting the image source
  const getIconSrc = (name) => {
    // You'll need to update these paths to where your icon images are stored
    switch (name) {
      case 'LinkedIn':
        return '/linkedin-01.png'; 
      case 'GitHub':
        return '/Vector.png';  
      case 'Discord':
        return '/discord.png'; 
      default:
        return '';
    }
  };

  // Data for the links
  const quickLinks = ["Downloads", "Releases", "Documentation", "Support"];
  const socialLinks = ["LinkedIn", "GitHub", "Discord"];
  
  // Class for text hover effect (gray to white)
  const textHoverClass = "text-gray-400 hover:text-white transition-colors duration-200";
  
  // Class for icon hover effect (subtle scale-up and opacity change)
  const iconHoverClass = "transition-all duration-300 hover:scale-[1.05] hover:opacity-100 opacity-80";

  return (
    <footer className="bg-black text-[#D6D2CD] py-12 px-6">
      <div className="max-w-6xl mx-auto border-t border-white/10 pt-8">

        {/* UPDATED GRID: Using 4 columns for desktop (md:grid-cols-4). 
            Using a large `gap-x-12` for the large space.
            The Logo/Copyright column will span 2 columns to take up the left space.
        */}
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-4 md:gap-x-16">

          {/* Column 1: Logo and Copyright (Spans 2 columns on desktop) 
             - This is the left-hand content
          */}
          <div className="col-span-1 md:col-span-2 flex flex-col items-start space-y-4">
            
            {/* Combined Logo */}
            <div className="flex cursor-pointer items-center space-x-2">
              <img
                src={"/union.png"} 
                alt="Logo Icon"
                className="h-6 w-auto" 
              />
              <img 
                src={"ScaffoldGen.png"} 
                alt="ScaffoldGen Text" 
                className="h-5 w-auto" 
              />
            </div>
            
            {/* Copyright text */}
            <p className="text-gray-500 text-sm mt-8 whitespace-nowrap">
              &copy; 2024 ScaffoldGenCLI. All rights reserved.
            </p>
          </div>

          {/* Column 2: Quick Links (Spans 1 column on desktop) */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <h3 className="text-lg cursor-pointer font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className={textHoverClass}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect with Us (Spans 1 column on desktop) */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <h3 className="text-lg cursor-pointer font-semibold mb-4 text-white">Connect with Us</h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className={`flex items-center space-x-2 ${textHoverClass}`}
                  >
                    <img 
                      src={getIconSrc(link)} 
                      alt={`${link} Icon`} 
                      className={`w-5 h-5 ${iconHoverClass}`}
                    />
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}