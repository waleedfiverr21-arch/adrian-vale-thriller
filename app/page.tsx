import Link from "next/link";
import { NovelArchive } from "@/components/archive";
import { DossierCallout } from "@/components/chrome";
import { ContinueReading } from "@/components/reading-room";
import { DispatchForm } from "@/components/forms";
import { BookIcon, Mark } from "@/components/icons";

export default function Home() {
  return (
    <>
      <section className="cinematic-hero">
        <img
          className="hero-backdrop"
          src="/images/night-road.webp"
          alt=""
          width="1680"
          height="945"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="scan-line" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              PSYCHOLOGICAL THRILLERS. UNCOMFORTABLE TRUTHS.
            </p>
            <h1>
              <span>SOME SECRETS</span>
              <span>WON’T STAY</span>
              <span className="signal-text">BURIED.</span>
            </h1>
            <p>
              Six stories about the things people hide,
              <br className="desktop-break" /> and what happens when someone
              starts looking.
            </p>
            <div className="hero-actions">
              <Link href="/read/dead-signal/" className="button signal-button">
                START READING <BookIcon />
              </Link>
              <Link href="/novels/" className="text-link">
                EXPLORE THE NOVELS
              </Link>
            </div>
            <ContinueReading />
          </div>
          <div className="hero-feature">
            <p className="eyebrow">THE FEATURED NOVEL</p>
            <Link href="/novels/dead-signal/" aria-label="Explore Dead Signal">
              <img
                src="/images/dead-signal.webp"
                alt="Dead Signal, a fictional thriller by Adrian Vale"
                width="225"
                height="338"
              />
            </Link>
            <p>
              The station went silent.
              <br />
              The voice didn’t.
            </p>
            <Link href="/novels/dead-signal/" className="text-link">
              DEAD SIGNAL / DISCOVER MORE
            </Link>
          </div>
          <div className="hero-bottom">
            <span>ADRIAN VALE / THRILLER FICTION</span>
            <span>SIX NOVELS. NO EASY ANSWERS.</span>
            <Mark />
          </div>
        </div>
      </section>
      <section className="container section-space" id="novels">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">THE NOVEL ARCHIVE</p>
            <h2>
              NOTHING IS
              <br />
              <span>AS IT SEEMS.</span>
            </h2>
          </div>
          <p>
            Lost recordings. Familiar strangers. The room that shouldn’t exist.
            Find the story that gets under your skin.
          </p>
        </div>
        <NovelArchive />
        <div className="archive-footer">
          <Link href="/novels/" className="text-link">
            SEARCH THE COMPLETE ARCHIVE
          </Link>
          <span>FOUR STANDALONES / ONE TWO-BOOK DETECTIVE SERIES</span>
        </div>
      </section>
      <div className="container">
        <DossierCallout />
      </div>
      <section className="home-author section-space">
        <div className="container home-author-grid">
          <div className="author-photo reveal">
            <img
              src="/images/adrian-portrait.webp"
              alt="Editorial portrait of the fictional author Adrian Vale in his writing room"
              width="540"
              height="675"
              loading="lazy"
            />
            <span className="photo-caption">THE AUTHOR / ADRIAN VALE</span>
          </div>
          <div className="home-author-copy reveal">
            <p className="eyebrow">BEHIND THE STORIES</p>
            <h2>
              I WRITE ABOUT
              <br />
              THE THINGS WE
              <br />
              <span>DON’T SAY.</span>
            </h2>
            <p>
              I’m interested in ordinary people with something to lose. In the
              small decisions that become impossible to undo. In the version of
              events everybody agrees on, and the person who doesn’t.
            </p>
            <p>
              My stories begin where certainty starts to fall apart. A familiar
              voice on the wrong recording. A photograph with the wrong date. A
              house with one room too many.
            </p>
            <Link href="/author/" className="button outline-button">
              MEET THE AUTHOR <Mark />
            </Link>
          </div>
        </div>
      </section>
      <section className="container pullquote-section reveal">
        <p className="eyebrow">A FRAGMENT FROM DEAD SIGNAL</p>
        <blockquote>
          “SILENCE WASN’T THE ABSENCE
          <br />
          OF AN ANSWER. SOMETIMES,
          <br />
          IT WAS <span>THE ANSWER.</span>”
        </blockquote>
        <Link href="/read/dead-signal/" className="text-link">
          READ THE OPENING EXCERPT
        </Link>
      </section>
      <section className="dispatch-section">
        <div className="container dispatch-grid">
          <div className="dispatch-heading">
            <p className="eyebrow">THE AFTER HOURS LIST</p>
            <h2>
              DON’T MISS
              <br />
              <span>THE NEXT TURN.</span>
            </h2>
            <p>
              New-story notes, pieces from the writing desk and a first look at
              what’s coming. Leave an address. Stay curious.
            </p>
            <div className="signal-rule">
              <Mark />
              <span>DISPATCHES FROM ADRIAN VALE</span>
            </div>
          </div>
          <div className="dispatch-panel">
            <DispatchForm id="home-dispatch" />
          </div>
        </div>
      </section>
    </>
  );
}
