import Link from "next/link";
import { Mark } from "@/components/icons";
export default function NotFound() {
  return (
    <section className="container missing-page">
      <Mark />
      <p className="eyebrow">NO RECORD AT THIS ADDRESS</p>
      <h1>
        A DEAD
        <br />
        <span>END.</span>
      </h1>
      <p>The page is missing. The stories are still here.</p>
      <Link href="/novels/" className="button signal-button">
        RETURN TO THE ARCHIVE
      </Link>
    </section>
  );
}
