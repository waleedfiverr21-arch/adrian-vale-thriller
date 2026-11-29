"use client";
import Link from "next/link";
import { useState } from "react";
import { categories, Novel, novels, novelCover } from "@/lib/novels";
import { BookIcon, SearchIcon } from "./icons";

function NovelRow({ novel }: { novel: Novel }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="novel-row">
      <Link
        href={`/novels/${novel.slug}/`}
        className="archive-cover"
        aria-label={`Explore ${novel.title}`}
      >
        <img
          src={novelCover(novel)}
          alt={`${novel.title} by Adrian Vale, original cover`}
          width="200"
          height="300"
          loading="lazy"
        />
      </Link>
      <div className="novel-row-copy">
        <p className="eyebrow">
          {novel.category}{" "}
          {novel.order ? `/ MARA KEENE ${novel.order}` : "/ STANDALONE"}
        </p>
        <Link href={`/novels/${novel.slug}/`}>
          <h3>{novel.title}</h3>
        </Link>
        <p>{novel.teaser}</p>
        <div className="novel-row-links">
          <Link href={`/novels/${novel.slug}/`} className="text-link">
            EXPLORE THE NOVEL
          </Link>
          <button
            type="button"
            className="synopsis-toggle"
            aria-expanded={expanded}
            aria-controls={`synopsis-${novel.slug}`}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "CLOSE SYNOPSIS" : "SYNOPSIS"}
            <span aria-hidden="true">{expanded ? "−" : "+"}</span>
          </button>
        </div>
        <div
          id={`synopsis-${novel.slug}`}
          className="inline-synopsis"
          hidden={!expanded}
        >
          <p>{novel.blurb[0]}</p>
          <Link href={`/read/${novel.slug}/`} className="text-link">
            READ THE OPENING
          </Link>
        </div>
      </div>
    </article>
  );
}
export function NovelArchive({ full = false }: { full?: boolean }) {
  const [category, setCategory] = useState("All novels");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const shown = novels
    .filter(
      (n) =>
        (category === "All novels" || n.category === category) &&
        `${n.title} ${n.category} ${n.series} ${n.motifs.join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "alphabetical"
        ? a.title.localeCompare(b.title)
        : novels.indexOf(a) - novels.indexOf(b),
    );
  return (
    <>
      <div className="archive-controls">
        <div
          className="genre-filters"
          role="group"
          aria-label="Filter novels by genre"
        >
          {["All novels", ...categories].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => setCategory(value)}
              className={category === value ? "active" : ""}
              aria-pressed={category === value}
            >
              {value}
            </button>
          ))}
        </div>
        {full && (
          <div className="archive-tools">
            <div className="archive-search">
              <label htmlFor="novel-search" className="sr-only">
                Search the novels
              </label>
              <input
                type="search"
                id="novel-search"
                placeholder="Title, theme or series"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <SearchIcon />
            </div>
            <div className="sort-wrap">
              <label htmlFor="novel-sort" className="sr-only">
                Sort novels
              </label>
              <select
                id="novel-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured order</option>
                <option value="alphabetical">Title: A to Z</option>
              </select>
            </div>
          </div>
        )}
      </div>
      {full && (
        <p className="results-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "novel" : "novels"} in the
          archive
        </p>
      )}
      {shown.length ? (
        <div className="novel-archive">
          {shown.map((novel) => (
            <NovelRow novel={novel} key={novel.slug} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <BookIcon />
          <h3>NO MATCH IN THE ARCHIVE.</h3>
          <p>Try another title, theme or series.</p>
          <button
            type="button"
            className="button signal-button"
            onClick={() => {
              setQuery("");
              setCategory("All novels");
            }}
          >
            SHOW ALL SIX NOVELS
          </button>
        </div>
      )}
    </>
  );
}
