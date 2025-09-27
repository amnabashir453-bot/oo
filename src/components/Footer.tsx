import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-slate-600">
        © {new Date().getFullYear()} BrandName. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;