import { useState } from "react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-purple-500">
          ExamMate
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>

          <Button className="bg-purple-600 hover:bg-purple-500">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-6 py-4 space-y-4">
          <a href="#home" onClick={() => setOpen(false)} className="block nav-link">Home</a>
          <a href="#about" onClick={() => setOpen(false)} className="block nav-link">About</a>
          <a href="#contact" onClick={() => setOpen(false)} className="block nav-link">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
