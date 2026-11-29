import type { Metadata } from "next";
import { DispatchForm } from "@/components/forms";
import { Mark } from "@/components/icons";
export const metadata: Metadata = {
  title: "Dispatches",
  description:
    "Reader notes, writing-room fragments and the next story. A demo reader list for the Adrian Vale author portfolio.",
};
export default function DispatchesPage() {
  return (
    <section className="container dispatch-page">
      <div>
        <p className="eyebrow">THE AFTER HOURS LIST</p>
        <h1>
          STAY
          <br />
          ONE STEP
          <br />
          <span>AHEAD.</span>
        </h1>
        <p>
          Notes from the writing room. Fragments of the next story. The
          occasional question that refuses to go away.
        </p>
        <ul className="dispatch-benefits">
          <li>First looks at new fictional story concepts.</li>
          <li>Notes on the details behind the novels.</li>
          <li>Original opening excerpts to read now.</li>
        </ul>
        <div className="signal-rule">
          <Mark />
          <span>ADRIAN VALE / READER DISPATCHES</span>
        </div>
      </div>
      <div className="dispatch-panel">
        <p className="eyebrow">LEAVE AN ADDRESS. STAY CURIOUS.</p>
        <h2>
          THE NEXT STORY
          <br />
          STARTS <span>HERE.</span>
        </h2>
        <DispatchForm id="dispatch-page" />
      </div>
    </section>
  );
}
