import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNovel, novels, novelCover } from "@/lib/novels";
import { BookIcon, Mark } from "@/components/icons";
export function generateStaticParams() {
  return novels.map((novel) => ({ slug: novel.slug }));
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
    title: novel?.title || "Novel not found",
    description: novel?.teaser,
    openGraph: novel ? { images: [{ url: novelCover(novel) }] } : undefined,
  };
}
export default async function NovelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const novel = getNovel(slug);
  if (!novel) notFound();
  const related = novels.filter(
    (n) => n.category === novel.category && n.slug !== slug,
  );
  return (
    <>
      <div className="container breadcrumb">
        <Link href="/novels/">THE NOVELS</Link>
        <span>/</span>
        <span>{novel.title.toUpperCase()}</span>
      </div>
      <section className="container novel-detail">
        <div className="detail-jacket">
          <div className="jacket-corners" aria-hidden="true" />
          <img
            src={novelCover(novel)}
            alt={`${novel.title} by Adrian Vale, original cover`}
            width="360"
            height="540"
            fetchPriority="high"
          />
          <p>
            {novel.category.toUpperCase()} /{" "}
            {novel.order ? `MARA KEENE · BOOK ${novel.order}` : "STANDALONE"}
          </p>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">A NOVEL BY ADRIAN VALE</p>
          <h1>{novel.title}</h1>
          <p className="detail-hook">{novel.hook}</p>
          <div className="detail-blurb">
            {novel.blurb.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="motif-tags">
            {novel.motifs.map((motif) => (
              <span key={motif}>{motif}</span>
            ))}
          </div>
          <div className="detail-actions">
            <Link
              href={`/read/${novel.slug}/`}
              className="button signal-button"
            >
              READ THE OPENING <BookIcon />
            </Link>
            <a
              href={`/excerpts/${novel.slug}.txt`}
              className="button outline-button"
              download
            >
              DOWNLOAD EXCERPT
            </a>
          </div>
          {novel.order === 2 && (
            <p className="series-note">
              New to Mara Keene? Start with{" "}
              <Link href="/novels/no-one-leaves-blackwater/">
                No One Leaves Blackwater.
              </Link>
            </p>
          )}
          <p className="detail-concept">
            Fictional novel concept / Original preview available
          </p>
        </div>
      </section>
      <section className="detail-quote">
        <div className="container">
          <Mark />
          <blockquote>“{novel.quote}”</blockquote>
          <span>FROM {novel.title.toUpperCase()}</span>
        </div>
      </section>
      <section className="container section-space related-novels">
        <p className="eyebrow">KEEP LOOKING</p>
        <h2>
          ANOTHER STORY.
          <br />
          <span>ANOTHER QUESTION.</span>
        </h2>
        <div className="related-row">
          {related.map((n) => (
            <Link key={n.slug} href={`/novels/${n.slug}/`}>
              <img
                src={novelCover(n)}
                alt={`${n.title} cover`}
                width="100"
                height="150"
                loading="lazy"
              />
              <div>
                <p className="eyebrow">{n.category}</p>
                <h3>{n.title}</h3>
                <p>{n.teaser}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
