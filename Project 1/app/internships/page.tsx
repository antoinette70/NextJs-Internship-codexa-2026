"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

type Internship = {
  id: string;
  title: string;
  company: string;
  location: string;
  skills: string;
  description: string;
  requirements: string;
  company_info: string;
  created_at: string;
};

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  const [titleSearch, setTitleSearch] = useState("");
  const [skillSearch, setSkillSearch] = useState("");
  const [locationSearch, setLocationSearch] = useState("");

  const fetchInternships = async () => {
    setLoading(true);

    let query = supabase
      .from("internships")
      .select("*")
      .order("created_at", { ascending: false });

    if (titleSearch) {
      query = query.ilike("title", `%${titleSearch}%`);
    }

    if (skillSearch) {
      query = query.ilike("skills", `%${skillSearch}%`);
    }

    if (locationSearch) {
      query = query.ilike("location", `%${locationSearch}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching internships:", error.message);
    } else {
      setInternships(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchInternships();
  };

  const clearFilters = () => {
    setTitleSearch("");
    setSkillSearch("");
    setLocationSearch("");

    setTimeout(() => {
      fetchInternships();
    }, 0);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Browse Internships</h1>
          <p className="text-gray-600 mt-2">
            Find internships by title, technology, or location.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="bg-white p-5 rounded-2xl shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            placeholder="Search by title"
            className="border rounded-lg px-3 py-2"
            value={titleSearch}
            onChange={(e) => setTitleSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Search by technology"
            className="border rounded-lg px-3 py-2"
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Search by location"
            className="border rounded-lg px-3 py-2"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Search
            </button>

            <button
              type="button"
              onClick={clearFilters}
              className="bg-gray-300 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Clear
            </button>
          </div>
        </form>

        {loading ? (
          <p>Loading internships...</p>
        ) : internships.length === 0 ? (
          <p className="text-gray-600">No internships found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {internships.map((internship) => (
              <div
                key={internship.id}
                className="bg-white rounded-2xl shadow p-5 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-xl font-bold">{internship.title}</h2>
                  <p className="text-gray-700 mt-1">{internship.company}</p>
                  <p className="text-gray-600 mt-1">{internship.location}</p>

                  <p className="text-sm text-gray-600 mt-3">
                    <span className="font-medium">Skills:</span>{" "}
                    {internship.skills}
                  </p>
                </div>

                <Link
                  href={`/internships/${internship.id}`}
                  className="mt-5 inline-block bg-blue-600 text-white text-center px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}