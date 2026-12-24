import { ChapterScene, Diagram } from "./Illustrations";
import Link from "next/link";
import { episodes, getChapterSlug } from "@/lib/data/episodes";
import { solutions } from "@/data/game/solutions";
import { GuideShell } from "./GuideShell";
import { CodeFinder } from "./CodeFinder";
import styles from "./reference.module.css";

const questions = {
  codes: [
    { question: "What is the shed code in Chapters 4 and 5?", answer: "Enter 4035364 both times. The first three digits refer to apartment 403 and the last four come from Sal’s opening dream." },
    { question: "Is the gallery code 768 or 867?", answer: "The rooms give 7, 6, 8 in that order. Place the first symbol at the bottom. Looking at the finished lock from the top, you should see 8, 6, 7." },
    { question: "Why does 3141 fail at the freezer?", answer: "3141 opens the classroom desk. Packerton’s freezer takes 1413. Both locks use two ones, a three and a four, so check their order." },
    { question: "Does Chapter 2 have a numeric box code?", answer: "The metal box uses symbols. Fit the missing cog first, then match the designs on its three faces." },
  ],
  puzzles: [
    { question: "Do I have to solve every puzzle to finish Sally Face?", answer: "Several detours lead to optional scenes, trophies or collectibles. For example, the apartment 201 panel hides a tape, while the cartoon house lock stands between Sal and a pyramid." },
    { question: "Why does a dial sequence fail on the second try?", answer: "Each press changes the starting position for the next attempt. Restore the original arrangement first or keep track of the rotations you have already made." },
    { question: "When should I stop to check collectibles?", answer: "In The Trial, count five teeth and nine tapes before entering 103. In Memories and Dreams, collect all six colored pieces before door five." },
    { question: "Can I follow these hints on a phone?", answer: "Yes. The instructions refer to positions and objects. For touch controls and version-specific problems, use the mobile notes in each chapter walkthrough." },
  ],
};

export function ReferencePage({ mode }: { mode: "codes" | "puzzles" }) {
  const codes = mode === "codes";
  const entries = solutions.filter(entry => !codes || entry.input);
  const sections = episodes.map(({ number, title }) => ({ id: `chapter-${number}`, name: title }));
  return <GuideShell mode={mode} sections={sections} faqs={questions[mode]}>
    {codes && <CodeFinder entries={entries.map(({ chapter, title, id, input }) => ({ chapter, title, id, input }))} />}
    {episodes.map(episode => {
      const { number, title } = episode;
      const rows = entries.filter(entry => entry.chapter === number);
      return <section className={styles.chapter} id={`chapter-${number}`} key={number}>
        <header><span>Chapter 0{number}</span><h2>{title}</h2></header>
        <ChapterScene chapter={number} mode={mode} />
        {rows.map(({ id, title, input, hint, steps }) => (
          <article key={id} id={id} className={codes ? styles.code : styles.puzzle}>
            <h3>{title}</h3>
            {codes ? <>
              <samp>{input}</samp>
              <p>{hint}</p>
              <Diagram id={id} />
              <Link href={`/puzzles#${id}`}>How to solve it →</Link>
            </> : <>
              <details><summary>Show a hint</summary><p>{hint}</p></details>
              <details><summary>Reveal solution</summary>
                {input && <samp>{input}</samp>}
                <Diagram id={id} />
                <p>{steps}</p>
                {input && <Link href={`/codes#${id}`}>See this input in the code list →</Link>}
              </details>
            </>}
          </article>
        ))}
        <footer>
          <Link href={`/chapters/${getChapterSlug(episode)}#walkthrough`}>Chapter {number} route →</Link>
          <Link href={`/guides/chapter-${number}-walkthrough#missables`}>Missable items →</Link>
          {number === 5 && <Link href="/ending-explained">Ending & epilogue →</Link>}
        </footer>
      </section>;
    })}
  </GuideShell>;
}
