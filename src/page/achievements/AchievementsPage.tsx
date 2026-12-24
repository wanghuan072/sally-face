import field from "@/style/common/field-notes.module.css";
import Image from "next/image";
import Link from "next/link";
import { achievements, getAchievementsByEpisode } from "@/lib/data/achievements";
import { chapterSlugFor } from "@/lib/data/chapter-slugs";
import { getChapterSlug, getEpisodeBySlug } from "@/lib/data/episodes";
import { AchievementTable } from "@/components/content/AchievementTable";
import { FaqList } from "@/components/common/FaqList";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/seo/JsonLd";
import { faqSchema } from "@/seo/schema";
import primitives from "@/style/common/primitives.module.css";
import styles from "@/style/page/hubs/hubs.module.css";

const faqs = [
  { question: "How many achievements does the Epic edition have?", answer: "Epic lists 35 achievements. Use the chapter objectives below to plan a run, then check earned badges in your Epic account." },
  { question: "Why is an iPhone achievement missing?", answer: "Version 1.5.55 addressed iOS unlock and sync issues. Check the installed version and your Game Center account before repeating a chapter." },
  { question: "How many achievements are in Sally Face?", answer: "The Steam version has 35 achievements, with seven associated with each Chapter." },
  { question: "Are there hidden achievements?", answer: "Yes. The table marks story-sensitive or concealed objectives with a hidden status." },
  { question: "Can I get all achievements in one playthrough?", answer: "No. Chapter One has two alternate tea outcomes, and several collectibles or skill challenges can require a Chapter replay." },
  { question: "What is the hardest Sally Face achievement?", answer: "Escaping Death, Dark Melodies and Destroyer are common difficulty spikes because they require clean performance over long sequences." },
];

const chapterNotes = {
  1: ["Choose one tea outcome per save; the other achievement needs its own replay.", "Before closing the case, check the morgue, fifth-floor wall and Larry's kitchen for The Unknown.", "Keep the Gear Boy, batteries and basement cartridge together for House of the Wretched."],
  2: ["Treat each Super Gear Boy signal as a stop: Devour needs all four seals.", "Best Buds is a chain of conversations—return to Larry after every major discovery.", "Use the crowbar on room 403 and finish its ghost encounter before the late 504 route."],
  3: ["Complete the timed prologue before the school route, then keep 3141 and 491145 tied to their correct locations.", "Speak to Travis in the bathroom and keep the sticky tack for the Clumpy route.", "Count all eleven journal pages before meeting Todd for the late objective."],
  4: ["Exhaust resident and Larry dialogue during the apartment search; it changes as the story advances.", "Verify five teeth and nine VHS tapes before room 103, which closes the main collection window.", "Handle the pillar and Endless One sequences only when you are ready for a clean guitar run."],
  5: ["Read optional notes and dialogue before the central chamber; both Seeker of Knowledge and Vestige depend on them.", "Collect all six color pieces before door five for DOG.", "A Game Over breaks Escaping Death; Epilogue also requires the first four Chapters to be complete before you finish."],
} as const;

export default function AchievementsPage() {
  return (
    <main id="main-content">
      <JsonLd data={faqSchema(faqs)} />
      <section className={styles.hero}>
        <Image className={styles.heroImage} src="/images/walkthrough/episode-two-bathroom-surge.webp" alt="Official Chapter Two screenshot of Sal and Larry during a supernatural surge" fill loading="eager" sizes="100vw" />
        <div className={`container ${styles.heroInner}`}><div><h1>Sally Face Achievements <span>All 35 Unlock Conditions</span></h1><p>Check every unlock in one place, then open the right Chapter for missable conversations, collectibles, codes and performance challenges.</p><div className={styles.heroActions}><a className={`${primitives.button} ${primitives.buttonPrimary}`} href="#master-table">Open master checklist ↓</a><Link className={primitives.button} href="/chapters">Chapter routes →</Link><a className={primitives.button} href="#platforms">Sync help ↓</a></div></div><aside className={styles.heroMeta} aria-label="Achievement guide highlights"><div><strong>35</strong><span>Steam achievements</span></div><div><strong>7</strong><span>Per Chapter</span></div><div><strong>!</strong><span>Hidden & missable</span></div></aside></div>
      </section>
      {/* 内页广告位 1：Hero 下方。 */}
      <div className="container"><AdSlot format="responsive" /></div>
      <div className={`container ${styles.content}`}>
        <section className={styles.notice}><strong>Before you replay:</strong> Only the first achievement listed for each Chapter is unmissable. Make saves before Chapter One's tea choice and Chapter Four's guitar sequences; for Escaping Death, treat any Chapter Five game over as a failed clean attempt.</section>
        <section className={primitives.section} id="master-table"><SectionTitle title="All 35 Achievements & Unlock Conditions" /><AchievementTable achievements={achievements} anchorRows /></section>
        {/* 内页广告位 2：完整成就表之后。 */}
        <AdSlot format="responsive" />
        <section className={primitives.section}>
          <SectionTitle title="Missable Achievement Notes by Chapter" />
          <div className={styles.chapterNotes}>
          {[1, 2, 3, 4, 5].map((number) => {
          const episode = getEpisodeBySlug(chapterSlugFor(number));
          return <article className={styles.chapterNote} id={`chapter-${number}-achievements`} key={number}><span id={`episode-${number}-achievements`} hidden /><h3>Chapter {number}: {episode ? episode.title : number}</h3><p><strong>{getAchievementsByEpisode(number).length} achievements.</strong> Plan these checks before moving on:</p><ul>{chapterNotes[number as keyof typeof chapterNotes].map((note) => <li key={note}>{note}</li>)}</ul>{episode ? <Link className={styles.chapterNoteLink} href={`/chapters/${getChapterSlug(episode)}#achievements`}>Open Chapter {number} route →</Link> : null}</article>;
          })}
          </div>
        </section>
        <Link className={field.ribbon} href="/ending-explained#epilogue"><small>Completion route</small>How to unlock the epilogue · Spoiler-free checklist →</Link>
        <section className={field.panel} id="platforms">
          <span className={field.kicker}>Achievement troubleshooting</span>
          <h2>Did the achievement unlock in your save?</h2>
          <p>Compare the chapter results with your platform profile. If the award appears in only one place, check the account and sync settings first. If both lists are blank for that objective, review the chapter conditions.</p>
          <div className={field.row}><strong>Steam</strong><p>When Steam has the award but the game is missing it, open Achievements in the game and select Sync in the top-right corner. Check that you’re using the Steam account that earned it.</p></div>
          <div className={field.row}><strong>Epic Games Store</strong><p>Epic tracks 35 achievements. A cloud save tells you where you left off. Check the achievement list separately to see which objectives earned credit.</p></div>
          <div className={field.row}><strong>iOS · Game Center</strong><p>Check the signed-in player and the app version. <Link href="/updates#ios-1-5-55">Version 1.5.55</Link> addressed unlock and sync failures. Write down the chapter and award before trying again.</p></div>
          <div className={field.row}><strong>Xbox & PlayStation</strong><p>Use the active Xbox profile or PlayStation trophy list to confirm credit. Match the objective to the steps in this guide, which follows the Steam order.</p></div>
          <Link href="/guides/chapter-1-walkthrough#missables">Missing one tea outcome? Plan the alternate route →</Link>
        </section>
        <section className={primitives.section}><SectionTitle title="Achievement Questions Players Ask" /><FaqList faqs={faqs} /></section>
      </div>
    </main>
  );
}
