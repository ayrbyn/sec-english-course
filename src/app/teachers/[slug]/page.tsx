import { siteData } from "@/lib/data";
import { notFound } from "next/navigation";
import { TeacherProfilePage } from "./teacher-profile";

// Generate static params for all teachers
export function generateStaticParams() {
  return siteData.teachers.list.map((teacher) => ({
    slug: teacher.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const teacher = siteData.teachers.list.find((t) => t.slug === slug);
  if (!teacher) return {};

  return {
    title: `${teacher.name} — Pengajar SEC`,
    description: teacher.bio,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const teacher = siteData.teachers.list.find((t) => t.slug === slug);

  if (!teacher) {
    notFound();
  }

  return <TeacherProfilePage teacher={teacher} />;
}
