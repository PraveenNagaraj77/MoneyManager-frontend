
import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-slate-500 sm:text-sm">
          © {new Date().getFullYear()} Money Manager. All rights reserved.
        </p>

        <p className="text-xs font-medium text-slate-600 sm:text-sm">
          Developed  by{" "}
          <span className="font-semibold text-emerald-600">
            Praveen
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
