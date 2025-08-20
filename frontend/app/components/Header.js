// components/Header.js
"use client";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md rounded-b-md">
      {/* Logo */}
      <div className="text-3xl font-extrabold tracking-wide">LibraShare</div>
      <nav className="flex space-x-4"></nav>
    </header>
  );
}
