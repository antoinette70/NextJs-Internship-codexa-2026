import Link from "next/link";

type InternshipCardProps = {
  id:  number;
  title: string;
  description: string;
  location: string;
};

export default function InternshipCard({
  id,
  title,
  description,
  location,
}: InternshipCardProps) {
  return (
    <Link href={`/internships/${id}/apply`}>
      <div className="bg-white rounded-lg shadow-md p-6 border border-blue-600 hover:shadow-lg transition cursor-pointer">

        <h2 className="text-xl font-semibold mb-2 text-blue-600">
          {title}
        </h2>

        <p className="text-gray-500 mb-4">
          {description}
        </p>

        <p className="font-medium text-black">
          {location}
        </p>

      </div>
    </Link>
  );
}