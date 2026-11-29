"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { databaseConnected, recordSubmission } from "@/lib/submissions";
import { Mark } from "./icons";
export function DispatchForm({ id = "dispatch" }: { id?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      setResult(
        await recordSubmission("dispatch", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          consent: data.get("consent") === "on",
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Try again shortly.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="dispatch-success" role="status">
        <Mark />
        <h3>YOUR PLACE IS SAVED.</h3>
        <p>
          {result === "demo"
            ? "Your demo signup is stored in this browser. No email has been sent."
            : "Your reader signup has been recorded. Thank you for joining."}
        </p>
        <p>
          Until the next dispatch, start with the opening of <i>Dead Signal.</i>
        </p>
        <Link href="/read/dead-signal/" className="button signal-button">
          ENTER THE READING ROOM
        </Link>
        <button
          className="text-link"
          type="button"
          onClick={() => setResult(null)}
        >
          BACK TO THE FORM
        </button>
      </div>
    );
  return (
    <form className="dispatch-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor={`${id}-name`}>FIRST NAME</label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="given-name"
          placeholder="Your name"
          maxLength={80}
        />
      </div>
      <div className="field">
        <label htmlFor={`${id}-email`}>EMAIL ADDRESS</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Your email address"
        />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          I want reader updates and have read the{" "}
          <Link href="/privacy/">privacy note.</Link>
        </span>
      </label>
      <button type="submit" className="button signal-button" disabled={busy}>
        {busy ? "SAVING YOUR PLACE…" : "JOIN THE DISPATCHES"}
        <Mark />
      </button>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p className="form-note">
        {databaseConnected
          ? "Reader details are recorded in the author’s list."
          : "PORTFOLIO DEMO / Details stay in this browser. No email is sent."}
      </p>
    </form>
  );
}
export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      setResult(
        await recordSubmission("message", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          message: String(data.get("message") || "").trim(),
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Try again shortly.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="message-success" role="status">
        <Mark />
        <h2>
          MESSAGE
          <br />
          <span>RECORDED.</span>
        </h2>
        <p>
          {result === "demo"
            ? "This demo message was saved on your device. It has not been sent to an author."
            : "Your message has been recorded for the author."}
        </p>
        <button
          className="button signal-button"
          type="button"
          onClick={() => setResult(null)}
        >
          WRITE ANOTHER MESSAGE
        </button>
      </div>
    );
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="contact-name">YOUR NAME</label>
          <input
            id="contact-name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Your full name"
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">EMAIL ADDRESS</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="Your email address"
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-message">YOUR MESSAGE</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={3000}
          placeholder="A reader note, a question, or a project enquiry…"
        />
      </div>
      <button className="button signal-button" type="submit" disabled={busy}>
        {busy ? "RECORDING MESSAGE…" : "LEAVE A MESSAGE"}
        <Mark />
      </button>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p className="form-note">
        {databaseConnected
          ? "Your note is recorded in the author’s private message collection."
          : "PORTFOLIO DEMO / Messages stay on this device and are not sent."}
      </p>
    </form>
  );
}
export function ClearLocalData() {
  const [cleared, setCleared] = useState(false);
  return (
    <div className="clear-data">
      <button
        type="button"
        className="button outline-button"
        onClick={() => {
          try {
            [
              "adrian-vale-reading",
              "adrian-vale-reader-settings",
              "adrian-vale-dispatch-demo",
              "adrian-vale-message-demo",
            ].forEach((key) => localStorage.removeItem(key));
            setCleared(true);
          } catch {
            setCleared(false);
          }
        }}
      >
        CLEAR MY DEMO DATA
      </button>
      {cleared && (
        <p role="status">
          Your demo signups, messages, reader settings and reading progress have
          been cleared from this browser.
        </p>
      )}
    </div>
  );
}
