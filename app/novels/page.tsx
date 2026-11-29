import type { Metadata } from "next";
import { NovelArchive } from "@/components/archive";
import { DossierCallout } from "@/components/chrome";
export const metadata: Metadata = {
  title: "The novels",
  description:
    "Browse all six Adrian Vale thriller concepts. Psychological suspense, crime fiction and conspiracy, with original opening excerpts.",
};
export default function NovelsPage() {
  return (
    <>
      <section className="container page-heading">
        <p className="eyebrow">SIX NOVELS / NO EASY ANSWERS</p>
        <h1>
          THE STORIES.
          <br />
          <span>WHAT THEY HIDE.</span>
        </h1>
        <p>
          Choose your way in. Every standalone is its own mystery. The Mara
          Keene books follow one detective into two very different cases.
        </p>
      </section>
      <section className="container section-bottom">
        <NovelArchive full />
        <DossierCallout />
      </section>
    </>
  );
}
