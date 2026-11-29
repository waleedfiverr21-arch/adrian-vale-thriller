import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms";
import { Mark } from "@/components/icons";
export const metadata: Metadata = {
  title: "Make contact",
  description:
    "A reader-contact demonstration for the fictional thriller author Adrian Vale.",
};
export default function ContactPage() {
  return (
    <section className="container contact-page">
      <div>
        <p className="eyebrow">A DIRECT LINE TO THE WRITING ROOM</p>
        <h1>
          MAKE
          <br />
          <span>CONTACT.</span>
        </h1>
        <p>
          A question about a story, a thought from the reading room, or a note
          you would like to leave. Start here.
        </p>
        <p>
          Looking for a first read?{" "}
          <Link href="/novels/" className="text-link">
            EXPLORE THE NOVELS.
          </Link>
        </p>
        <Mark className="contact-mark" />
      </div>
      <div className="contact-panel">
        <ContactForm />
      </div>
    </section>
  );
}
