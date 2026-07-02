"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (!search.trim()) return;

    router.push(`/internships?search=${search}`);
    setSearch("");
  };

  return (
    <nav className="bg-gray-900 shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <div className="text-xl font-bold text-blue-600">
        InternFlow 🚀
      </div>

      {/* SEARCH BAR */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Search internships..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-1 rounded w-64"
        />

        <button className="bg-blue-600 text-white px-3 py-1 rounded">
          Search
        </button>
      </form>

      {/* Links */}
      <div className="flex gap-6 text-white font-medium">
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link href="/internships" className="hover:text-blue-600">
          Internships
        </Link>

        <Link href="/login" className="hover:text-blue-600">
          Login
        </Link>
      </div>
    </nav>
  );
}