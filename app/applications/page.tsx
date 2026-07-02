"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Application = {
  id: number;
  full_name: string;
  email: string;
  message: string;
  cv_url: string;
  internship_id: string;
  created_at?: string;
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.log("FETCH ERROR:", error);
      } else {
        setApplications(data || []);
      }

      setLoading(false);
    };

    fetchApplications();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center">
        Loading applications...
      </div>
    );
  }

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Applications Dashboard
      </h1>

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="border p-4 rounded-lg shadow"
            >
              <h2 className="font-bold text-lg">
                {app.full_name}
              </h2>

              <p className="text-gray-600">{app.email}</p>

              <p className="mt-2">{app.message}</p>

              <p className="text-sm text-gray-500 mt-2">
                Internship ID: {app.internship_id}
              </p>

              <a
                href={app.cv_url}
                target="_blank"
                className="text-blue-600 underline mt-2 block"
              >
                Download CV
              </a>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}