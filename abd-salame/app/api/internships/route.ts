import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      title: "Software Developer Intern ",
      description: "Work with modern web technologies and cloud platforms.",
      location: "Berlin, Germany",
    },
    {
      id: 2,
      title: "Data Analyst Intern",
      description: "Analyze data and create business insights.",
      location: "Munich, Germany",
    },
    {
      id: 3,
      title: "Cloud Engineering Intern",
      description: "Learn AWS and help deploy cloud infrastructure.",
      location: "Hamburg, Germany",
    },
    {
      id: 4,
      title: "Cyber Security Intern",
      description:
        "Assist in monitoring security systems, identifying vulnerabilities, and protecting company networks.",
      location: "Frankfurt, Germany",
    },
  ]);
}