"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Internship = {
  id: number;
  title: string;
  description: string;
};

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    const fetchInternships = async () => {
      setLoading(true);

      let query = supabase.from("internships").select("*");

      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      const { data, error } = await query.order("id", {
        ascending: false,
      });

      if (error) {
        console.log("FETCH ERROR:", error);
        setInternships([]);
      } else {
        setInternships(data || []);
      }

      setLoading(false);
    };

    fetchInternships();
  }, [search]);

  if (loading) {
    return <p className="p-6">Loading internships...</p>;
  }

  return (
    <main className="w-full p-6 max-w-5xl mx-auto bg-white">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Available Internships
      </h1>

      {internships.length === 0 ? (
        <p>No internships found.</p>
      ) : (
        <div className="space-y-4 text-blue-600">
          {internships.map((job) => (
            <Link
              key={job.id}
              href={`/internships/${job.id}/apply`}
              className="block border p-4 rounded-lg hover:shadow"
            >
              <h2 className="text-xl font-semibold">
                {job.title}
              </h2>

              <p className="text-gray-600">
                {job.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}