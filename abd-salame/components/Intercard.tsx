type InternshipCardProps = {
  title: string;
  description: string;
  location: string;
};

export default function InternshipCard({
  title,
  description,
  location,
}: InternshipCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-blue-600">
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
  );
}