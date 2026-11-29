import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { novels, getNovel } from "@/lib/novels";
import ReadingRoom from "@/components/reading-room";
export function generateStaticParams() {
  return novels.map((n) => ({ slug: n.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const novel = getNovel(slug);
  return {
    title: `Read ${novel?.title || "an excerpt"}`,
    description: novel?.teaser,
  };
}
export default async function ExcerptPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const novel = getNovel(slug);
  if (!novel) notFound();
  return <ReadingRoom novel={novel} />;
}
