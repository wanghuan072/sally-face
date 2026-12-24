import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { AuthorByline } from "@/components/common/AuthorByline";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { FaqList } from "@/components/common/FaqList";
import { JsonLd } from "@/seo/JsonLd";
import { articleSchema, breadcrumbSchema, collectionSchema, faqSchema } from "@/seo/schema";
import { tdk } from "@/seo/tdk";
import type { Faq } from "@/types/game";
import article from "@/style/page/content/article.module.css";
import styles from "./reference.module.css";

const topics = {
  codes: { label: "Codes & passwords", heading: "Sally Face Codes", subtitle: "Locks, passwords & sequences", image: "/images/walkthrough/gear-boy-screen.webp", lead: "Find the lock by chapter or search for a room, a name or a number. Each entry shows what to enter and where to use it." },
  puzzles: { label: "Puzzle solutions", heading: "Sally Face Puzzles", subtitle: "Hints before answers", image: "/images/walkthrough/episode-two-bathroom-surge.webp", lead: "Choose your chapter and find the scene on screen. Open a hint for a nudge, or reveal the solution for the exact steps. Later answers stay folded." },
  ending: { label: "Ending explained", heading: "Sally Face Ending Explained", subtitle: "The trial, the ritual & the epilogue", image: "/images/episodes/episode-5-memories-and-dreams-official.webp", lead: "Finished Memories and Dreams? Follow Sal’s story from Addison Apartments to the last scene at the temple. If you’re still playing, start with the spoiler-free completion checklist." },
};

type Mode = keyof typeof topics;

export function TopicLinks({ current }: { current?: Mode }) {
  return <nav aria-label="Sally Face reference guides" className={styles.related}>
    {(Object.keys(topics) as Mode[]).filter(key => key !== current).map(key => (
      <Link href={tdk[key].path} key={key}>{topics[key].label} →</Link>
    ))}
  </nav>;
}

export function GuideShell({ mode, faqs, sections, children }: {
  mode: Mode;
  faqs: Faq[];
  sections: { id: string; name: string }[];
  children: ReactNode;
}) {
  const { title, description, path } = tdk[mode];
  const { label, heading, subtitle, image, lead } = topics[mode];
  const schema = mode === "ending" ? articleSchema({ title, description, path, image })
    : collectionSchema(title, description, path, sections.map(({ id, name }) => ({ name, path: `${path}#${id}` })));
  return <main id="main-content">
    <JsonLd data={[schema, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: label, path }]), faqSchema(faqs)]} />
    <header className={article.hero}>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label }]} />
        <div className={article.heroGrid}>
          <div>
            <h1>{heading}<span>{subtitle}</span></h1>
            <p className={article.lead}>{lead}</p>
            <AuthorByline />
            <TopicLinks current={mode} />
            <a className={styles.skip} href={mode === "codes" ? "#find-code" : `#${sections[0].id}`}>{mode === "codes" ? "Search codes" : mode === "puzzles" ? "Start with Chapter One" : "Jump to the spoiler-free checklist"} ↓</a>
          </div>
          <div className={article.heroImage}>
            <Image src={image} alt="" fill loading="eager" sizes="(max-width: 768px) 100vw, 450px" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </div>
    </header>
    <div className="container"><AdSlot format="responsive" /></div>
    <div className={`container ${styles.layout}`}>
      <nav className={styles.index} aria-label="On this page">
        <strong>{mode === "ending" ? "Reading order" : "Jump to chapter"}</strong>
        {sections.map(({ id, name }, i) => <a key={id} href={`#${id}`}><span>0{i + 1}</span>{name}</a>)}
        <a href="#faq"><span>?</span>Common questions</a>
      </nav>
      <div className={styles.body}>{children}</div>
    </div>
    <div className="container"><AdSlot format="responsive" />
      <section className={styles.faq} id="faq"><h2>{label} · Common questions</h2><FaqList faqs={faqs} /></section>
    </div>
  </main>;
}
