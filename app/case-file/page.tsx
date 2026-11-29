import type { Metadata } from "next";
import Mystery from "@/components/mystery";
export const metadata: Metadata = {
  title: "The Missing Minute",
  description:
    "Inspect three fictional exhibits, compare three witness accounts and find the contradiction in an original interactive mystery.",
};
export default function CaseFilePage() {
  return (
    <section className="container case-page">
      <Mystery />
    </section>
  );
}
