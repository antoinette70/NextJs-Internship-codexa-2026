export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold">InternFlow</h3>
          <p className="mt-3 text-gray-300">
            Connecting students and graduates with internship opportunities.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold">Contact</h3>
          <p className="mt-3 text-gray-300">
            Hauptstraße 123
          </p>
          <p className="text-gray-300">
            44787 Bochum, Germany
          </p>
          <p className="text-gray-300">
            Email: contact@internflow.com
          </p>
          <p className="text-gray-300">
            Phone: +49 123 456 789
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li>Home</li>
            <li>Internships</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
        © 2026 InternFlow. All rights reserved.
      </div>
    </footer>
  );
}