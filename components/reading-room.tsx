"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getNovel, Novel } from "@/lib/novels";
type ReadingRecord = {
  slug: string;
  position: number;
  percent: number;
  updatedAt: string;
};
export function ContinueReading() {
  const [record, setRecord] = useState<ReadingRecord | null>(null);
  useEffect(() => {
    try {
      const value = JSON.parse(
        localStorage.getItem("adrian-vale-reading") || "null",
      );
      if (
        value &&
        getNovel(value.slug) &&
        Number.isFinite(value.percent) &&
        value.percent > 0 &&
        value.percent < 100
      )
        setRecord(value);
    } catch {}
  }, []);
  const novel = record ? getNovel(record.slug) : null;
  return novel && record ? (
    <div className="continue-reading">
      <span className="eyebrow">YOUR OPEN FILE / {record.percent}% READ</span>
      <Link href={`/read/${novel.slug}/`}>
        CONTINUE {novel.title.toUpperCase()}
      </Link>
    </div>
  ) : null;
}
export default function ReadingRoom({ novel }: { novel: Novel }) {
  const [theme, setTheme] = useState<"night" | "paper">("night");
  const [size, setSize] = useState(20);
  const [percent, setPercent] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const ready = useRef(false);
  const frame = useRef<number | null>(null);
  useEffect(() => {
    let position = 0;
    try {
      const settings = JSON.parse(
        localStorage.getItem("adrian-vale-reader-settings") || "null",
      );
      if (settings?.theme === "paper") setTheme("paper");
      if (settings && Number.isFinite(settings.size))
        setSize(Math.max(16, Math.min(26, settings.size)));
      const record = JSON.parse(
        localStorage.getItem("adrian-vale-reading") || "null",
      );
      if (record?.slug === novel.slug && Number.isFinite(record.position))
        position = record.position;
    } catch {}
    const id = requestAnimationFrame(() => {
      if (scroller.current) scroller.current.scrollTop = position;
      ready.current = true;
    });
    return () => {
      cancelAnimationFrame(id);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [novel.slug]);
  useEffect(() => {
    if (!ready.current) return;
    try {
      localStorage.setItem(
        "adrian-vale-reader-settings",
        JSON.stringify({ theme, size }),
      );
    } catch {}
  }, [theme, size]);
  function onScroll() {
    if (!ready.current || frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const element = scroller.current;
      if (!element) return;
      const max = element.scrollHeight - element.clientHeight;
      const progress =
        max > 0
          ? Math.min(
              100,
              Math.max(0, Math.round((element.scrollTop / max) * 100)),
            )
          : 100;
      setPercent(progress);
      try {
        localStorage.setItem(
          "adrian-vale-reading",
          JSON.stringify({
            slug: novel.slug,
            position: element.scrollTop,
            percent: progress,
            updatedAt: new Date().toISOString(),
          }),
        );
      } catch {}
    });
  }
  return (
    <section className="reading-room" data-theme={theme}>
      <header className="reader-topbar">
        <Link href="/" className="reader-brand">
          ADRIAN VALE<span>/ READING ROOM</span>
        </Link>
        <Link href={`/novels/${novel.slug}/`} className="reader-exit">
          EXIT EXCERPT <span aria-hidden="true">×</span>
        </Link>
      </header>
      <div className="reader-controls">
        <div className="reader-size">
          <span>TEXT SIZE</span>
          <button
            type="button"
            aria-label="Decrease text size"
            disabled={size <= 16}
            onClick={() => setSize((s) => Math.max(16, s - 2))}
          >
            A−
          </button>
          <button
            type="button"
            aria-label="Increase text size"
            disabled={size >= 26}
            onClick={() => setSize((s) => Math.min(26, s + 2))}
          >
            A+
          </button>
        </div>
        <div
          className="reader-themes"
          role="group"
          aria-label="Reading color mode"
        >
          <button
            type="button"
            onClick={() => setTheme("night")}
            aria-pressed={theme === "night"}
          >
            NIGHT
          </button>
          <button
            type="button"
            onClick={() => setTheme("paper")}
            aria-pressed={theme === "paper"}
          >
            PAPER
          </button>
        </div>
        <span className="reader-percent" aria-live="polite">
          {percent}% READ
        </span>
      </div>
      <div
        className="reading-progress"
        role="progressbar"
        aria-label="Excerpt reading progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <div
        className="reader-scroll"
        ref={scroller}
        onScroll={onScroll}
        tabIndex={0}
        aria-label={`${novel.title} excerpt`}
      >
        <article className="reader-article">
          <p className="eyebrow">OPENING EXCERPT / {novel.category}</p>
          <h1>{novel.title}</h1>
          <p className="reader-byline">BY ADRIAN VALE</p>
          <div className="reader-prose" style={{ fontSize: `${size}px` }}>
            {novel.excerpt.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="reader-end">
            <p className="eyebrow">END OF PREVIEW. THE QUESTIONS REMAIN.</p>
            <Link
              href={`/novels/${novel.slug}/`}
              className="button signal-button"
            >
              BACK TO THE NOVEL
            </Link>
            <a
              href={`/excerpts/${novel.slug}.txt`}
              download
              className="text-link"
            >
              DOWNLOAD THIS EXCERPT
            </a>
            <p>
              Original fictional excerpt for a Chapterform portfolio concept.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
