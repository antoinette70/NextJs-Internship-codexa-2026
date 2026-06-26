"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditInternshipPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [companyInfo, setCompanyInfo] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInternship = async () => {
      const { data, error } = await supabase
        .from("internships")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }

      if (data) {
        setTitle(data.title || "");
        setCompany(data.company || "");
        setLocation(data.location || "");
        setSkills(data.skills || "");
        setDescription(data.description || "");
        setRequirements(data.requirements || "");
        setCompanyInfo(data.company_info || "");
      }

      setLoading(false);
    };

    if (id) {
      fetchInternship();
    }
  }, [id]);

  const handleUpdateInternship = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const { error } = await supabase
      .from("internships")
      .update({
        title,
        company,
        location,
        skills,
        description,
        requirements,
        company_info: companyInfo,
      })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push("/dashboard/internships");
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading internship...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-6">Edit Internship</h1>

        {message && <p className="text-red-600 text-sm mb-4">{message}</p>}

        <form onSubmit={handleUpdateInternship} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Title</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Company</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Location</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Required Skills</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              className="w-full border rounded-lg px-3 py-2"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Requirements</label>
            <textarea
              className="w-full border rounded-lg px-3 py-2"
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Company Information</label>
            <textarea
              className="w-full border rounded-lg px-3 py-2"
              rows={3}
              value={companyInfo}
              onChange={(e) => setCompanyInfo(e.target.value)}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Update Internship
            </button>

            <Link
              href="/dashboard/internships"
              className="bg-gray-300 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}