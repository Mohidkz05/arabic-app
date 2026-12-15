import Link from "next/link";
import { PatternMachine } from "@/components/landing/pattern-machine";
import { ReturningRedirect } from "@/components/landing/returning-redirect";
import { Segments } from "@/components/landing/segments";
import { MixedText } from "@/components/ui";
import { getAllCards } from "@/lib/content";
import { applyPattern, PLACEHOLDERS } from "@/lib/core/morphology";

/**
 * Public landing page (MOH-73). Persuade surface: one goal, starting lesson 1.
 * World: Beirut/Cairo modernist poster (D33); see the direction contract in
 * app/layout.tsx. Claims here must stay true to what is built (D25): no
 * learner counts, no outcomes, no features that don't exist yet.
 */

const GITHUB = "https://github.com/Mohidkz05/arabic-app";

function StartLink({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <Link
      href="/today"
      className={
        tone === "ink"
          ? "bg-ink-field text-paper-text hover:bg-secondary group inline-flex min-h-14 items-center gap-3 px-7 text-lg font-bold transition-colors duration-150"
          : "bg-paper-text text-ink hover:bg-saffron group inline-flex min-h-14 items-center gap-3 px-7 text-lg font-bold transition-colors duration-150"
      }
    >
      Start lesson 1
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="square"
        aria-hidden
        className="transition-transform duration-200 ease-out group-hover:translate-x-1"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

/** The three steps of a session, each with one real artifact. */
function SessionStep({
  title,
  body,
  children,
}: {
  title: string;
  body: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="border-paper-muted/40 grid gap-6 border-t py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12">
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-paper-text text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-black">
          {title}
        </h3>
        <p className="text-paper-muted max-w-[46ch] text-lg leading-relaxed">
          {body}
        </p>
      </div>
      <div className="flex items-center">{children}</div>
    </li>
  );
}

const INTERVALS = ["1 day", "3 days", "9 days", "3 weeks", "2 months"];

export default function Landing() {
  const cards = getAllCards();
  // A real card from Unit 1, quoted as authored.
  const sample = cards.find(
    (c) => c.answer === "جَلَسَ" && c.format === "build",
  );

  return (
    <main data-landing className="flex flex-1 flex-col">
      <ReturningRedirect />

      {/* ── Hero: the saffron field ─────────────────────────────────── */}
      <section className="bg-saffron text-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pt-5 sm:px-8">
          <span
            className="bg-ink-field inline-flex items-center gap-1.5 px-2.5 py-1"
            aria-hidden
          >
            <bdi lang="ar" dir="rtl" className="text-base">
              <Segments
                segments={PLACEHOLDERS.map((text, i) => ({
                  text,
                  slot: i as 0 | 1 | 2,
                }))}
                tone="ink"
              />
            </bdi>
          </span>
          <a
            href={GITHUB}
            className="text-ink-soft hover:text-ink inline-flex min-h-11 items-center text-sm font-semibold underline"
          >
            Source on GitHub
          </a>
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-10 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pt-14 lg:pb-20">
          <div className="flex flex-col gap-6">
            <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-black tracking-[-0.02em] text-balance">
              Arabic words are built, not memorised.
            </h1>
            <p className="text-ink-soft max-w-[40ch] text-[clamp(1.1rem,1rem+0.5vw,1.35rem)] leading-relaxed font-medium">
              Almost every Arabic word is a three-letter root poured into a
              pattern. Learn the patterns, and words you have never seen start
              to make sense. Try one.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <StartLink />
              <span className="text-ink-soft text-sm font-semibold">
                About 5 minutes · free · no account
              </span>
            </div>
          </div>

          <PatternMachine />
        </div>
      </section>

      {/* ── How a session works: the ink band ───────────────────────── */}
      <section
        aria-labelledby="session-heading"
        className="bg-ink-field text-paper-text"
      >
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:pt-24">
          <h2
            id="session-heading"
            className="font-display max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.02em]"
          >
            Five minutes, three moves.
          </h2>
          <ol className="mt-10">
            <SessionStep
              title="Learn one idea"
              body="A few sentences on a single pattern, shown on real words. Then straight into practice."
            >
              <div className="flex flex-col gap-2">
                <span className="text-paper-muted text-sm font-semibold">
                  The pattern for “he did it”
                </span>
                <span className="text-[clamp(2.5rem,6vw,3.75rem)]">
                  <bdi lang="ar" dir="rtl">
                    <Segments
                      segments={applyPattern(PLACEHOLDERS, "فَعَلَ")}
                      tone="ink"
                    />
                  </bdi>
                </span>
              </div>
            </SessionStep>

            <SessionStep
              title="Produce the answer"
              body="You build the word yourself from its letters and vowels instead of picking it from a list. Every answer comes with the rule behind it."
            >
              {sample && (
                <figure className="border-paper-muted/50 flex w-full flex-col gap-3 border-2 p-5">
                  <figcaption className="text-paper-muted text-sm">
                    A card from Unit 1
                  </figcaption>
                  <p className="text-paper-text leading-arabic text-lg">
                    <MixedText text={sample.prompt} />
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="text-[2rem]">
                      <bdi lang="ar" dir="rtl">
                        <Segments
                          segments={applyPattern(["ج", "ل", "س"], "فَعَلَ")}
                          tone="ink"
                        />
                      </bdi>
                    </span>
                    <span className="text-root-3-on-ink inline-flex items-center gap-1.5 text-sm font-semibold">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="square"
                        aria-hidden
                      >
                        <path d="M4 12.5l5 5L20 6.5" />
                      </svg>
                      Correct
                    </span>
                  </p>
                  {sample.note && (
                    <p className="text-paper-muted leading-arabic border-paper-muted/40 border-t pt-3">
                      <MixedText text={sample.note} />
                    </p>
                  )}
                </figure>
              )}
            </SessionStep>

            <SessionStep
              title="Come back just in time"
              body={
                <>
                  Each card is scheduled by{" "}
                  <a
                    href="https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-Algorithm"
                    className="text-paper-text underline"
                  >
                    FSRS
                  </a>
                  , an open spaced-repetition algorithm, to return just before
                  you would forget it. Sessions end when the work is done.
                </>
              }
            >
              <figure className="flex w-full flex-col gap-3">
                <ol
                  className="flex w-full items-end"
                  aria-label="Example review intervals"
                >
                  {INTERVALS.map((label, i) => (
                    <li
                      key={label}
                      className="border-paper-muted/60 flex flex-col gap-2 border-l-2 pl-2"
                      style={{ flexGrow: [1, 1.4, 2, 3, 4.2][i] }}
                    >
                      <span
                        className="bg-root-2-on-ink block"
                        style={{ height: `${10 + i * 9}px` }}
                        aria-hidden
                      />
                      <span className="text-paper-text text-sm font-semibold whitespace-nowrap">
                        {label}
                      </span>
                    </li>
                  ))}
                </ol>
                <figcaption className="text-paper-muted text-sm">
                  Illustrative. Real intervals adapt to how well you know each
                  card.
                </figcaption>
              </figure>
            </SessionStep>
          </ol>
        </div>
      </section>

      {/* ── What it refuses: the paper sheet ────────────────────────── */}
      <section aria-labelledby="refuse-heading" className="bg-canvas text-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="flex flex-col gap-5">
            <h2
              id="refuse-heading"
              className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.02em]"
            >
              What you won’t find here.
            </h2>
            <p className="text-muted max-w-[44ch] text-lg leading-relaxed">
              Progress is what you can now read and build, not a number to
              protect. Your study history stays in your own browser: no account,
              no tracking.
            </p>
          </div>
          <ul className="flex flex-col">
            {["Streaks", "Points", "Leaderboards", "Guilt notifications"].map(
              (item) => (
                <li
                  key={item}
                  className="border-ink border-b-2 py-2 first:border-t-2"
                >
                  <span className="sr-only">No </span>
                  <s className="font-display decoration-root-1 text-[clamp(1.75rem,4vw,3rem)] leading-tight font-black decoration-[0.12em]">
                    {item}
                  </s>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* ── Close: back to the field ────────────────────────────────── */}
      <section aria-labelledby="close-heading" className="bg-saffron text-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div className="flex flex-col gap-4">
            <h2
              id="close-heading"
              className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.02em]"
            >
              Start with one root.
            </h2>
            <p className="text-ink-soft max-w-[52ch] text-lg leading-relaxed font-medium">
              In the app today: Form I verbs in the past and present tense,{" "}
              {cards.length} practice cards across two units. More verb forms
              and real-text reading are next.
            </p>
          </div>
          <StartLink />
        </div>
      </section>

      <footer className="bg-ink-field text-paper-muted">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm sm:px-8">
          <span>
            Built with Next.js and TypeScript. Word engine and scheduler are
            open source.
          </span>
          <a
            href={GITHUB}
            className="text-paper-text inline-flex min-h-11 items-center font-semibold underline"
          >
            View the code
          </a>
        </div>
      </footer>
    </main>
  );
}
