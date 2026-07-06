"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";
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

export default function InternshipDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [internship, setInternship] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);

  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchInternship = async () => {
      const { data, error } = await supabase
        .from("internships")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching internship:", error.message);
      } else {
        setInternship(data);
      }

      setLoading(false);
    };

    if (id) {
      fetchInternship();
    }
  }, [id]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMessage("");
    setSubmitting(true);

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      setSubmitMessage("You must be logged in to apply.");
      setSubmitting(false);
      return;
    }

    if (!cvFile) {
      setSubmitMessage("Please upload your CV.");
      setSubmitting(false);
      return;
    }

    const fileExt = cvFile.name.split(".").pop();
    const fileName = `${userData.user.id}-${Date.now()}.${fileExt}`;
    const filePath = `${userData.user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("cvs")
      .upload(filePath, cvFile);

    if (uploadError) {
      setSubmitMessage(uploadError.message);
      setSubmitting(false);
      return;
    }

    const { error: insertError } = await supabase.from("applications").insert([
      {
        internship_id: id,
        user_id: userData.user.id,
        message: applicationMessage,
        cv_url: filePath,
      },
    ]);

    if (insertError) {
      setSubmitMessage(insertError.message);
      setSubmitting(false);
      return;
    }

    setSubmitMessage("Application submitted successfully.");
    setApplicationMessage("");
    setCvFile(null);
    setShowApplyForm(false);
    setSubmitting(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading internship details...</p>
      </main>
    );
  }

  if (!internship) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Internship not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow">
        <Link href="/internships" className="text-blue-600">
          Back to Internships
        </Link>

        <div className="mt-6">
          <h1 className="text-3xl font-bold">{internship.title}</h1>
          <p className="text-xl text-gray-700 mt-2">{internship.company}</p>
          <p className="text-gray-600 mt-1">{internship.location}</p>
        </div>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Required Skills</h2>
          <p className="text-gray-700 mt-2">{internship.skills}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Description</h2>
          <p className="text-gray-700 mt-2 whitespace-pre-line">
            {internship.description}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Requirements</h2>
          <p className="text-gray-700 mt-2 whitespace-pre-line">
            {internship.requirements}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold">Company Information</h2>
          <p className="text-gray-700 mt-2 whitespace-pre-line">
            {internship.company_info || "No company information available."}
          </p>
        </section>

        <div className="mt-8">
          <button
            onClick={() => setShowApplyForm(!showApplyForm)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            {showApplyForm ? "Cancel Application" : "Apply Now"}
          </button>
        </div>

        {showApplyForm && (
          <form
            onSubmit={handleApply}
            className="mt-6 border rounded-2xl p-5 bg-gray-50 space-y-4"
          >
            <h2 className="text-xl font-semibold">Apply for this Internship</h2>

            <div>
              <label className="block mb-1 font-medium">Short Message</label>
              <textarea
                className="w-full border rounded-lg px-3 py-2"
                rows={4}
                placeholder="Write a short message to the company..."
                value={applicationMessage}
                onChange={(e) => setApplicationMessage(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Upload CV</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="w-full border rounded-lg px-3 py-2 bg-white"
                onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Accepted files: PDF, DOC, DOCX.
              </p>
            </div>

            {submitMessage && (
              <p
                className={`text-sm ${
                  submitMessage.includes("successfully")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {submitMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        )}

        {!showApplyForm && submitMessage && (
          <p className="mt-4 text-green-600 text-sm">{submitMessage}</p>
        )}
      </div>
    </main>
  );
}