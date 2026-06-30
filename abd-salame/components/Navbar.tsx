import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <div className="text-xl font-bold text-blue-600">
        InternFlow 🚀
      </div>

      {/* Links */}
      <div className="flex gap-6 text-gray-700 font-medium">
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