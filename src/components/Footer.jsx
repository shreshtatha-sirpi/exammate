import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white p-8 text-center">
      <h3 className="text-xl font-bold mb-2">ExamMate</h3>

      <p>Email: support@exammate.com</p>
      <p>Phone: +91 9876543210</p>

      <div className="mt-4 space-x-4">
        <a href="#" className="hover:text-purple-400">Privacy Policy</a>
        <a href="#" className="hover:text-purple-400">Terms</a>
        <a href="#" className="hover:text-purple-400">Help</a>
      </div>

      <p className="mt-4 text-sm text-gray-400">
        © 2025 ExamMate. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
