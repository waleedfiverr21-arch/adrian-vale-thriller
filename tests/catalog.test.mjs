import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../", import.meta.url);
const novels = JSON.parse(
  readFileSync(new URL("data/novels.json", root), "utf8"),
);
const mystery = JSON.parse(
  readFileSync(new URL("data/mystery.json", root), "utf8"),
);
test("the portfolio has exactly six distinct novels", () => {
  assert.equal(novels.length, 6);
  assert.equal(new Set(novels.map((n) => n.slug)).size, 6);
  assert.equal(new Set(novels.map((n) => n.title)).size, 6);
  for (const n of novels) assert.match(n.slug, /^[a-z]+(?:-[a-z]+)*$/);
});
test("four standalones and one two-book detective series have consistent order", () => {
  assert.equal(novels.filter((n) => n.series === "Standalone").length, 4);
  assert.deepEqual(
    novels
      .filter((n) => n.series === "Mara Keene")
      .map((n) => n.order)
      .sort(),
    [1, 2],
  );
  for (const category of ["Psychological", "Crime", "Conspiracy"])
    assert.equal(novels.filter((n) => n.category === category).length, 2);
});
test("each novel has a different real cover and a complete downloadable excerpt", () => {
  const hashes = [];
  for (const n of novels) {
    const image = new URL(`public/images/${n.slug}.webp`, root);
    assert.ok(statSync(image).size > 10000);
    hashes.push(createHash("sha256").update(readFileSync(image)).digest("hex"));
    assert.ok(n.excerpt.join(" ").split(/\s+/).length >= 180);
    assert.ok(
      readFileSync(
        new URL(`public/excerpts/${n.slug}.txt`, root),
        "utf8",
      ).includes(n.excerpt[0]),
    );
    assert.equal(n.blurb.length, 3);
  }
  assert.equal(new Set(hashes).size, 6);
});
test("the mystery has three independent exhibits and an answer supported by the outage", () => {
  assert.equal(mystery.evidence.length, 3);
  assert.equal(new Set(mystery.evidence.map((e) => e.id)).size, 3);
  assert.equal(mystery.witnesses.length, 3);
  assert.equal(mystery.answer, "rhea");
  assert.match(
    mystery.evidence.find((e) => e.id === "timeline").text,
    /21:10.*21:16/,
  );
  assert.match(
    mystery.evidence.find((e) => e.id === "maintenance").text,
    /no battery backup/,
  );
  assert.match(
    mystery.witnesses.find((w) => w.id === mystery.answer).statement,
    /21:13/,
  );
  assert.ok(
    readFileSync(
      new URL("public/excerpts/missing-minute-casefile.txt", root),
      "utf8",
    ).includes(mystery.explanation),
  );
});
