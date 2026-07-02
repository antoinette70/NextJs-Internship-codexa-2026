type Internship = {
  id: number;
  title: string;
  description?: string;
  location: string;
};

async function getInternships(): Promise<Internship[]> {
  const res = await fetch("http://localhost:3000/api/internships", {
    cache: "no-store",
  });

  return res.json();
}

export default async function Page() {
  const internships = await getInternships();

  return (
    <main className="p-6 text-black">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid gap-4">
        {internships?.map((item) => (
          <div key={item.id} className="border p-4 rounded-lg bg-white">
            <h2 className="font-semibold text-lg">{item.title}</h2>
            <p>{item.description}</p>
            <p className="text-sm text-gray-500">{item.location}</p>
          </div>
        ))}
      </div>
    </main>
  );
}