import type { Metadata } from "next";
import { ClearLocalData } from "@/components/forms";
export const metadata: Metadata = { title: "Privacy note" };
export default function PrivacyPage() {
  return (
    <article className="container privacy-page">
      <p className="eyebrow">THE SMALL PRINT, IN PLAIN LANGUAGE</p>
      <h1>
        YOUR DATA.
        <br />
        <span>YOUR CHOICE.</span>
      </h1>
      <p>
        This is a Chapterform portfolio concept. Adrian Vale, all six novels,
        the author biography and the interactive mystery are fictional.
      </p>
      <h2>DEMO SIGNUPS AND MESSAGES</h2>
      <p>
        Without a connected database, the forms store the details you enter in
        this browser only. They do not send email, subscribe you to a real
        mailing platform, or contact a real author. You can remove the demo data
        below.
      </p>
      <h2>READING PROGRESS</h2>
      <p>
        The reading room stores the last excerpt you read, its scroll position
        and your text settings on this device. This lets you return to your
        place and keep your preferred night or paper mode. These settings are
        not shared with other visitors.
      </p>
      <h2>OPTIONAL DATABASE CONNECTION</h2>
      <p>
        The supplied Supabase adapter can record dispatch signups and messages
        in the project configured by the site owner. It does not send email.
        Before using the website for a real author, the owner must connect an
        email service and update this privacy note to match their actual setup.
      </p>
      <h2>NO ADVERTISING SCRIPTS</h2>
      <p>
        No advertising or analytics scripts have been added. The illustrations,
        author image and cover designs are original portfolio assets. Downloads
        are plain text excerpts.
      </p>
      <ClearLocalData />
    </article>
  );
}
