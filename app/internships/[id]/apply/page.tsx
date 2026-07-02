"use client";

import { use } from "react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Page(props: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();

  // ✅ UNWRAP PARAMS (IMPORTANT FIX)
  const params = use(props.params);
  const id = params.id;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("PARAMS ID:", id);

    // ✅ validation
    if (!fullName || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      alert("Invalid email");
      return;
    }

    if (!cv) {
      alert("Please upload a CV");
      return;
    }

    setLoading(true);

    try {
      console.log("SUBMIT STARTED");
      console.log("INTERNSHIP ID:", id);

      // 1. Upload CV
      const fileName = `${Date.now()}-${cv.name}`;

      const { error: uploadError } = await supabase.storage
        .from("cvs")
        .upload(fileName, cv);

      if (uploadError) {
        console.log("UPLOAD ERROR:", uploadError);
        alert("CV upload failed");
        setLoading(false);
        return;
      }

      // 2. Get public URL
      const { data: urlData } = supabase.storage
        .from("cvs")
        .getPublicUrl(fileName);

      const cvUrl = urlData.publicUrl;

      console.log("CV URL:", cvUrl);

      // 3. INSERT INTO DATABASE
      const { data: insertData, error: insertError } = await supabase
        .from("applications")
        .insert([
          {
            internship_id: id, // ✅ FIXED HERE
            full_name: fullName,
            email: email,
            message: message,
            cv_url: cvUrl,
          },
        ]);

      console.log("INSERT DATA:", insertData);
      console.log("INSERT ERROR:", insertError);

      if (insertError) {
        alert(insertError.message);
        setLoading(false);
        return;
      }

      alert("Application submitted successfully!");

      setFullName("");
      setEmail("");
      setMessage("");
      setCv(null);

      router.push("/success");

    } catch (err) {
      console.log("CATCH ERROR:", err);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <main className="p-6 max-w-2xl mx-auto bg-white">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">
        Apply for Internship
      </h1>

      <p className="text-gray-600 mb-6">
        Internship ID: {id}
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 border p-6 rounded-lg bg-blue-950"
      >
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Why are you applying?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border p-2 rounded"
        />

        {/* CV UPLOAD */}
        <label className="border-2 border-dashed border-gray-400 rounded-lg p-6 text-center cursor-pointer block">
          <p>📄 Upload Your CV</p>

          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setCv(file);
            }}
          />

          {cv ? (
            <p className="text-green-600 mt-2">✅ {cv.name}</p>
          ) : (
            <p className="text-gray-500 mt-2">No file selected</p>
          )}
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </main>
  );
}