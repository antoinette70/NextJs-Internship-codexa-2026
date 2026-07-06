"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string | undefined>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setEmail(data.user.email);
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-600">Logged in as: {email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 border rounded-xl p-4">
            <h2 className="font-semibold">Manage Internships</h2>
            <p className="text-sm text-gray-600 mt-1">
              Add, edit, and delete internship posts.
            </p>
          </div>

          <div className="bg-gray-50 border rounded-xl p-4">
            <h2 className="font-semibold">Applications</h2>
            <p className="text-sm text-gray-600 mt-1">
              View student applications later.
            </p>
          </div>

          <div className="bg-gray-50 border rounded-xl p-4">
            <h2 className="font-semibold">Backend Status</h2>
            <p className="text-sm text-green-600 mt-1">
              Supabase connected.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}