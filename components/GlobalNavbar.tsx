"use client"

import { useState } from "react"
import SidebarSlider from "@/components/SidebarSlider"
import { GiHamburgerMenu } from "react-icons/gi"

export default function GlobalNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
     {/* Navbar */}
    <div className="fixed top-0 left-0 w-full bg-white border-b z-40 flex items-center justify-between px-4 h-14">
      
      {/* Hamburger */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="p-2 text-gray-700 hover:text-gray-900"
      >
        <GiHamburgerMenu size={24} />
      </button>

      {/* Titel in het midden */}
      <div className="absolute left-1/2 transform -translate-x-1/2 font-semibold text-lg uppercase">
        UX/UI Ontwerp en gedrag
      </div>

      {/* Rechts (leeg voor nu of later profiel) */}
      <div className="w-6" />
    </div>

      {/* SidebarSlider component */}
      <SidebarSlider isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}>
        <nav className="flex flex-col space-y-4">
          <a href="/home" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline">About</a>
          <a href="/contact" className="hover:underline">Contact</a>
          <a href="/login" className="hover:underline">Login</a>
        </nav>
      </SidebarSlider>
    </>
  )
}
