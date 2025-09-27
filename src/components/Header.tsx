"use client";
import Link from "next/link";
import Navbar from "./Navbar";
import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          BrandName
        </Link>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;