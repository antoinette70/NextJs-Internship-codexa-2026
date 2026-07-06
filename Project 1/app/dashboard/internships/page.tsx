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

export default function ManageInternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInternships = async () => {
    const { data, error } = await supabase
      .from("internships")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching internships:", error.message);
    } else {
      setInternships(data || []);
    }

    setLoading(false);
  };

  const deleteInternship = async (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete this internship?");

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("internships")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchInternships();
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading internships...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Manage Internships</h1>
            <p className="text-gray-600">Add, edit, and delete internship posts.</p>
          </div>

          <Link
            href="/dashboard/internships/add"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Internship
          </Link>
        </div>

        {internships.length === 0 ? (
          <p className="text-gray-600">No internships found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">Title</th>
                  <th className="border p-3 text-left">Company</th>
                  <th className="border p-3 text-left">Location</th>
                  <th className="border p-3 text-left">Skills</th>
                  <th className="border p-3 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {internships.map((internship) => (
                  <tr key={internship.id}>
                    <td className="border p-3">{internship.title}</td>
                    <td className="border p-3">{internship.company}</td>
                    <td className="border p-3">{internship.location}</td>
                    <td className="border p-3">{internship.skills}</td>
                    <td className="border p-3 space-x-2">
                      <Link
                        href={`/dashboard/internships/edit/${internship.id}`}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteInternship(internship.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6">
          <Link href="/dashboard" className="text-blue-600">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}