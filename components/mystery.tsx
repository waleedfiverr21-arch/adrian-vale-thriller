"use client";
import { useState } from "react";
import mystery from "@/data/mystery.json";
import { Mark } from "./icons";
export default function Mystery() {
  const [open, setOpen] = useState<string[]>([]);
  const [seen, setSeen] = useState<string[]>([]);
  const [choice, setChoice] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  function inspect(id: string) {
    setOpen((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
    setSeen((current) => (current.includes(id) ? current : [...current, id]));
  }
  return (
    <div className="mystery-experience">
      <section className="case-intro">
        <div>
          <p className="eyebrow">A BONUS SCENE FROM THE NOTEBOOK</p>
          <h1>
            THE MISSING
            <br />
            <span>MINUTE.</span>
          </h1>
        </div>
        <div>
          <p>{mystery.premise}</p>
          <p className="case-progress" aria-live="polite">
            EVIDENCE REVIEWED: {seen.length} / {mystery.evidence.length}
          </p>
        </div>
      </section>
      <section className="evidence-section" aria-labelledby="evidence-heading">
        <div className="section-rule">
          <h2 id="evidence-heading">EXAMINE THE EVIDENCE</h2>
          <span>THREE EXHIBITS. TAKE YOUR TIME.</span>
        </div>
        <div className="evidence-grid">
          {mystery.evidence.map((item) => (
            <article
              className={`evidence-card ${open.includes(item.id) ? "expanded" : ""}`}
              key={item.id}
            >
              <button
                type="button"
                aria-expanded={open.includes(item.id)}
                aria-controls={`evidence-${item.id}`}
                onClick={() => inspect(item.id)}
              >
                <Mark />
                <span className="eyebrow">{item.type}</span>
                <h3>{item.label}</h3>
                <span className="evidence-action">
                  {seen.includes(item.id) ? "INSPECTED" : "INSPECT EXHIBIT"}
                  <span aria-hidden="true">
                    {open.includes(item.id) ? "−" : "+"}
                  </span>
                </span>
              </button>
              <div
                id={`evidence-${item.id}`}
                hidden={!open.includes(item.id)}
                className="evidence-text"
              >
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <fieldset className="witness-fieldset">
        <legend>WHICH ACCOUNT NEEDS A SECOND QUESTION?</legend>
        <p className="witness-instruction">
          Read each statement in the light of the evidence. Choose the account
          that contradicts the record.
        </p>
        <div className="witness-grid">
          {mystery.witnesses.map((witness) => (
            <label
              key={witness.id}
              className={`witness-card ${choice === witness.id ? "selected" : ""}`}
            >
              <input
                type="radio"
                name="witness"
                value={witness.id}
                checked={choice === witness.id}
                onChange={() => {
                  setChoice(witness.id);
                  setResult(null);
                }}
              />
              <span className="witness-name">{witness.name}</span>
              <span className="witness-statement">“{witness.statement}”</span>
            </label>
          ))}
        </div>
        <div className="case-submit">
          <button
            className="button signal-button"
            type="button"
            disabled={seen.length !== 3 || !choice}
            onClick={() => setResult(choice === mystery.answer)}
          >
            CHECK MY REASONING <Mark />
          </button>
          <p>
            {seen.length < 3
              ? "Inspect all three exhibits before making your call."
              : !choice
                ? "Choose a witness to compare their account with the evidence."
                : "The evidence is ready. What does it tell you?"}
          </p>
        </div>
      </fieldset>
      {result !== null && (
        <section
          className={`case-result ${result ? "correct" : ""}`}
          role="status"
        >
          <p className="eyebrow">
            {result ? "A CONTRADICTION FOUND" : "LOOK AT THE RECORD AGAIN"}
          </p>
          <h2>
            {result
              ? "RHEA NEEDS A SECOND QUESTION."
              : "THAT ACCOUNT STILL FITS."}
          </h2>
          <p>
            {result
              ? mystery.explanation
              : "Compare the announcement time with the power-cut window. Then check which systems have battery backup. A stopped clock and working emergency lights can both be consistent with a power failure."}
          </p>
          {result ? (
            <a
              href="/excerpts/missing-minute-casefile.txt"
              download
              className="button signal-button"
            >
              DOWNLOAD THE CASE & SOLUTION
            </a>
          ) : (
            <button
              type="button"
              className="button outline-button"
              onClick={() => setResult(null)}
            >
              REVIEW MY CHOICE
            </button>
          )}
        </section>
      )}
      <button
        type="button"
        className="reset-case text-link"
        onClick={() => {
          setOpen([]);
          setSeen([]);
          setChoice("");
          setResult(null);
        }}
      >
        RESET THE CASE
      </button>
      <p className="case-disclaimer">
        A fictional interactive mystery. An inconsistent account is a lead, not
        proof of guilt.
      </p>
    </div>
  );
}
