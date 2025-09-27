"use client";
import React from "react";
import Link from "next/link";

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
      {/* Brand */}
      <Link href="/" className="text-2xl font-bold text-sky-600">
        MyShop
      </Link>

      {/* Links */}
      <div className="flex gap-6">
        <Link href="/" className="hover:text-sky-600">
          Home
        </Link>
        <Link href="/products" className="hover:text-sky-600">
          Products
        </Link>
        <Link href="/cart" className="hover:text-sky-600">
          Cart
        </Link>
        <Link href="/about" className="hover:text-sky-600">
          About
        </Link>
        <Link href="/contact" className="hover:text-sky-600">
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;