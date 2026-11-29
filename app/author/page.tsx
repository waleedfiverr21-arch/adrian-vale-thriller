import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/icons";
export const metadata: Metadata = {
  title: "The author",
  description:
    "Meet Adrian Vale, a fictional thriller author created for the Chapterform portfolio.",
};
export default function AuthorPage() {
  return (
    <>
      <section className="container author-page">
        <div className="author-page-copy">
          <p className="eyebrow">THE PERSON BEHIND THE UNRELIABLE PEOPLE</p>
          <h1>
            ADRIAN
            <br />
            <span>VALE.</span>
          </h1>
          <p className="author-lead">
            The story usually starts with a detail that doesn’t fit.
          </p>
          <p>
            A person knows something they shouldn’t. A room is missing from a
            floor plan. A recording disagrees with a memory. It is rarely the
            loudest thing in the scene that interests me.
          </p>
          <p>
            I write psychological thrillers, crime stories and conspiracies
            about people trying to hold on to a version of the world that has
            stopped making sense. They make mistakes. They tell themselves
            useful stories. Sometimes, they finally ask the right question.
          </p>
          <p>
            The four standalone novels each open a different door. The Mara
            Keene books follow a detective whose most difficult investigations
            tend to disturb things she thought she already understood.
          </p>
          <p>
            When I step away from the desk, I tend to notice empty places,
            overheard fragments and the particular quiet of a town after dark.
            Some of those things find their way back to the page.
          </p>
          <Link href="/novels/" className="button signal-button">
            FIND YOUR FIRST VALE NOVEL <Mark />
          </Link>
        </div>
        <figure className="author-page-photo">
          <img
            src="/images/adrian-portrait.webp"
            alt="Editorial black-and-white portrait of the fictional author Adrian Vale"
            width="540"
            height="675"
          />
          <figcaption>ADRIAN VALE / AT THE WRITING DESK</figcaption>
        </figure>
      </section>
      <section className="writing-notes">
        <div className="container">
          <p className="eyebrow">
            THREE THINGS THAT FIND THEIR WAY INTO THE WORK
          </p>
          <div className="notes-grid">
            <article>
              <Mark />
              <h2>THE UNSAID.</h2>
              <p>
                The pause before an answer. The question nobody asks. What
                people leave out when they need to be believed.
              </p>
            </article>
            <article>
              <Mark />
              <h2>THE FAMILIAR.</h2>
              <p>
                A place you know well enough to stop noticing. Until one
                ordinary detail changes everything.
              </p>
            </article>
            <article>
              <Mark />
              <h2>THE AFTERMATH.</h2>
              <p>
                A decision is rarely the end of a story. It is usually the point
                where the interesting part begins.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
