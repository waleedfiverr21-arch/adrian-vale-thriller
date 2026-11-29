# Adrian Vale — Thriller Author Portfolio

An original thriller and mystery author website for Chapterform. It has its own cinematic noir identity: near-black surfaces, electric-yellow accents, photographic covers, a hard-edged archive layout, Oswald display type, Manrope body copy and IBM Plex Mono labels.

## Run locally

Requires Node.js 22+ and npm. The Supabase SDK requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate and build

```sh
npm test
npm run build
npm run typecheck
```

Next.js exports the production site to `out/`. Deploy that directory to a static host; a Node.js production server is not needed.

## Included experience

- A cinematic home page and six-novel archive.
- Genre filtering, title/theme/series search, alphabetical sorting and expandable synopses.
- Six separate novel pages.
- Six dedicated excerpt-reading pages with adjustable text size, night/paper modes, reading progress and automatic resume on the last excerpt.
- An original interactive mystery, **The Missing Minute**, with three inspectable exhibits, three witness accounts, answer checking and a downloadable solution.
- Author, Dispatches, Contact, Privacy and custom not-found pages.
- Original covers for all six novels, an atmospheric hero image and a fictional author portrait.
- Downloadable original opening excerpts for every novel.
- Clip-revealed headings, a slow cinematic image entrance, a single scan-line entrance, archive image hover effects and reduced-motion support.

## Exactly six novels

1. Dead Signal — standalone conspiracy thriller.
2. The Quiet Witness — standalone psychological thriller.
3. No One Leaves Blackwater — Mara Keene, book one.
4. The Hollow Verdict — Mara Keene, book two.
5. The Room Below — standalone psychological thriller.
6. After the Sirens — standalone conspiracy thriller.

Adrian Vale, his biography, the novels and the interactive case are fictional. This portfolio does not represent real incidents, published sales, reviews, awards or endorsements. The case is a bonus scene, not a seventh novel.

## Demo forms and optional Supabase

Without credentials, dispatch signups and contact messages are saved only in the visitor's browser. The forms clearly say that no email is sent. Reading progress and reading preferences also stay in the browser. The Privacy page can clear this project's demo data.

For database storage:

1. Create your own Supabase project.
2. Run `supabase/schema.sql` in its SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the public URL and anonymous key. Never put a service-role key in browser code.
5. Restart development, or rebuild the static export with those variables present.

The adapter inserts into `vale_dispatches` and `vale_messages`. The schema enables row-level security and does not grant public read access to submissions. Review records through the Supabase project owner's dashboard or a separately authenticated admin/server tool.

This integration records signups and messages. It does not send newsletters, confirmation email or contact notifications. Connect an email provider and update the privacy note before launching a real author's version.

## Edit the project

- `data/novels.json`: the six novels, their categories, descriptions, series order and excerpts.
- `data/mystery.json`: interactive case evidence, witness statements and solution.
- `app/page.tsx`: the home page.
- `app/globals.css`: the visual identity, layouts, responsive behavior and animation system.
- `components/archive.tsx`: filtering, search, sorting and synopsis expansion.
- `components/reading-room.tsx`: reading controls, local progress and resume.
- `components/mystery.tsx`: interactive case behavior.
- `components/forms.tsx` and `lib/submissions.ts`: forms and storage adapter.
- `public/images/`: all eight optimized image assets.
- `public/excerpts/`: six novel openings and the bonus case download.
- `app/layout.tsx`: metadata and font imports. Change `metadataBase` to your own domain when deploying elsewhere.

## Assets and fonts

All eight raster assets were created with the built-in image generation tool. Their prompts are included in `ASSET_PROMPTS.md`. Web-optimized files are bundled with this source. Fontsource installs the three font families; their licenses are included under `public/fonts/`.

The small crosshair and book symbols are native SVG components. No tracking or advertising scripts have been added.
