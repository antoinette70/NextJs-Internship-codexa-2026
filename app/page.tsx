import Hero from "@/components/hero";
import InternshipCard from "@/components/Intercard";

async function getInternships() {
  const res = await fetch(
    "http://localhost:3000/api/internships",
    {
      cache: "no-store",
    }
  );

  return res.json();
}
type internship = {
  id: number;
  title: string;
  description: string;
  location: string;
};

export default async function Home() {
  const internships = await getInternships();

  return (
    <main className="min-h-screen bg-white flex flex-col items-center py-16">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Hero />

        <div className="grid md:grid-cols-3 gap-6">
          {internships.map((internship:internship) => (
            <InternshipCard
              key={internship.id}
              id={internship.id}
              title={internship.title}
              description={internship.description}
              location={internship.location}
            />
          ))}
        </div>
      </section>
    </main>
  );
}