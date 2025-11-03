"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Search, X, Menu } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { label: "Downloads", href: "#Downloads" },
    { label: "Releases", href: "#Release" },
  ];
  const postSearchLinks = [
    { label: "Docs", href: "#Docs" },
    { label: "Snippet Manager", href: "#Snippet" },
  ];

  const Logo = () => (
    <div className="flex cursor-pointer items-center space-x-2">
      {/* 1. ICON Image (Union.png) */}
      <Image
        // Assuming Union.png is the icon file in your public folder
        src={"/Union.png"}
        alt="ScaffoldGen Icon"
        width={24}
        height={24}
        className="h-6 w-6"
      />

      {/* 2. NAME/TEXT Image (ScaffoldgenCLI.png) */}
      <Image
        // Assuming ScaffoldgenCLI.png is the text file in your public folder
        src={"/ScaffoldgenCLI.png"}
        alt="ScaffoldGen CLI Text"
        width={116}
        height={24}
        className="h-6 w-auto"
      />
    </div>
  );

  return (
    <nav className="w-full bg-black fixed top-0 left-0 right-0 z-50">
      {/* REMOVED: The green and blue divider lines */}

      <div className="flex items-center justify-between h-[88px] px-6 md:px-[140px] py-5">
        {/* Logo - FIXED: Now correctly renders the image component */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Desktop Navigation Group */}
        <div className="hidden md:flex items-center gap-10">
          {/* Links... */}
          {navLinks.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-[#D6D2CD] hover:text-gray-500 transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}

          {/* Search Bar - STYLES SWAPPED */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="
        bg-black
        ring-1 
        ring-white/[0.1]
        rounded-md
        text-[#D6D2CD]
        text-sm
        placeholder-neutral-400
        pl-4 pr-10
        h-10 w-[180px]
        
        /* SWAP: When focused, remove the subtle ring */
        focus:outline-none 
        focus:ring-0 
        focus:ring-transparent
      "
            />
            {/* Search Icon */}
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          </div>

          {/* Links... */}
          {postSearchLinks.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-[#D6D2CD] hover:text-gray-500 transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="ml-3">
            <Menu className="w-6 h-6 text-[#D6D2CD]" />
          </button>
        </div>
      </div>

      {/* MOBILE FULL-SCREEN MENU */}
      <div
        className={`
          flex md:hidden flex-col gap-4 py-20 fixed top-0 right-0 bottom-0 w-64 h-screen z-50 
          bg-black transition-transform duration-300 shadow-xl
          ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <ul className="flex flex-col gap-8 text-xl font-medium w-full px-6">
          {/* Close Button (X Icon) */}
          <button
            onClick={toggleMenu}
            className="absolute top-6 right-6 text-[#D6D2CD] hover:text-white transition"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Combined Menu Items */}
          {[...navLinks, ...postSearchLinks].map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                onClick={toggleMenu}
                className="text-[#D6D2CD] hover:text-gray-100 transition-colors block border-b border-gray-800 pb-2"
              >
                {item.label}
              </a>
            </li>
          ))}

          {/* Mobile Search */}
          <div className="relative mt-4">
            <input
              type="text"
              placeholder="Search..."
              className="bg-gray-900 text-[#D6D2CD] text-sm placeholder-gray-600 pl-4 pr-10 py-2 rounded-md w-full focus:outline-none focus:border-gray-600 border border-gray-800"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          </div>
        </ul>
      </div>

      {/* Optional: Backdrop */}
      {isMenuOpen && (
        <div
          onClick={toggleMenu}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        ></div>
      )}
    </nav>
  );
}
