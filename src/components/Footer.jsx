// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-4">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center text-sm">
        <p>© {new Date().getFullYear()} Money Manager. All rights reserved.</p>
        <p className="text-purple-400">Developed by Praveen</p>
      </div>
    </footer>
  );
};

export default Footer;
