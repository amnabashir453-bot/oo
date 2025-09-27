"use client";
import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
}

const Button: React.FC<Props> = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const base =
    "px-4 py-2 rounded-2xl font-medium shadow-sm transition-transform active:scale-[.99]";
  const variants: Record<string, string> = {
    primary: "bg-sky-600 text-white hover:bg-sky-700 shadow",
    ghost:
      "bg-white border border-slate-200 text-slate-800 hover:bg-slate-50",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;