import field from "@/style/common/field-notes.module.css";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FaqList } from "@/components/common/FaqList";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/seo/JsonLd";
import { faqSchema } from "@/seo/schema";
import primitives from "@/style/common/primitives.module.css";
import styles from "@/style/page/hubs/hubs.module.css";

const platforms = [
  { label: "PC / Steam", note: "Windows, macOS and Linux", detail: "Episode One starts the story. If you already own it, add the Season Pass to continue with The Wretched. New players can get both in the Complete Game bundle.", href: siteConfig.official.steam },
  { label: "PC / GOG", note: "DRM-free complete game", detail: "GOG sells the full five-chapter game as a DRM-free Windows, macOS and Linux download. Galaxy is optional.", href: siteConfig.official.gog },
  { label: "PC / itch.io", note: "Direct from Portable Moose", detail: "The developer page sells Episode One, with the Season Pass (Chapters 2–5 and the soundtrack) as a separate purchase.", href: siteConfig.official.itch },
  { label: "PC / Game Jolt", note: "Listed in the Press Kit", detail: "Another official PC listing for Episode One and the Season Pass, alongside Steam and itch.io.", href: siteConfig.official.gameJolt },
  { label: "Android / Google Play", note: "Official mobile release · 16 Aug 2026", detail: "Portable Moose’s Android edition includes all five chapters. Install through Google Play; there is no separate official APK file.", href: siteConfig.official.android },
  { label: "iPhone & iPad", note: "Official App Store release · 16 Aug 2026", detail: "The native iOS edition launched with the tenth-anniversary mobile port. Requires iOS / iPadOS 15.6 or later and includes the full story.", href: siteConfig.official.ios },
  { label: "Nintendo Switch", note: "First console port · 21 Jan 2021", detail: "The complete game on Nintendo eShop for handheld or docked play.", href: siteConfig.official.switch },
  { label: "PlayStation", note: "PS4 · 15 Apr 2022", detail: "Official PlayStation Store edition of the complete game, released with the Xbox port.", href: siteConfig.official.playstation },
  { label: "Xbox", note: "Xbox One & Series X|S · 15 Apr 2022", detail: "Official Xbox store edition of the complete game. Compatible with Xbox One and Series X|S.", href: siteConfig.official.xbox },
];

const steamOptions = [
  { label: "Episode One", chapters: "1", advice: "Start here to investigate the murder at Addison Apartments. You can add the remaining episodes later." },
  { label: "Season Pass", chapters: "2–5", advice: "Requires Episode One in your Steam library. Continue from your existing save after installing the DLC." },
  { label: "Complete Game", chapters: "1–5", advice: "Includes Episode One and the Season Pass. Choose this if you’re starting fresh and want the full story." },
];

const editions = [
  { title: "Episode One only", detail: "Steam, itch.io and Game Jolt start with Chapter 1: Strange Neighbors. That is a short opening chapter, not the full game." },
  { title: "Complete five chapters", detail: "On Steam, pair Episode One with the Season Pass or buy the Complete Game bundle. GOG, mobile and console editions include all five chapters in one purchase." },
  { title: "Soundtrack", detail: "The Steam Complete Game bundle and the itch.io Season Pass include the official soundtrack. GOG lists soundtrack files as goodies." },
];

const faqs = [
  { question: "Is Sally Face free?", answer: "No. Every official listing is paid software. Store prices and discounts change; confirm the price on the storefront before you buy." },
  { question: "Does Steam Episode One include the whole game?", answer: "No. Episode One is Chapter 1. Chapters 2–5 are the Season Pass, also sold with Episode One as the Complete Game bundle." },
  { question: "Can I download Sally Face on Android?", answer: "Yes. The official Google Play version launched August 16, 2026 and includes all five chapters. Use the listing published by Portable Moose (com.portablemoose.sallyface)." },
  { question: "Is there a Sally Face APK?", answer: "Google Play installs an Android package internally. Portable Moose does not offer a separate official APK download. Avoid third-party cracked packages." },
  { question: "Is Sally Face on iPhone?", answer: "Yes. The App Store listing launched August 16, 2026 with the Android edition. It requires iOS or iPadOS 15.6 or later and includes all five chapters." },
  { question: "Does Sally Face run on Mac or Linux?", answer: "Yes. Steam, GOG and itch.io list Windows, macOS and Linux. Steam’s current minimums are Windows 10, macOS X 10.8 with Metal-capable graphics, and Ubuntu 14.04.5 LTS." },
  { question: "Is Sally Face on the Epic Games Store?", answer: "Yes. Epic lists Sally Face for Windows and macOS with controller support, cloud saves and 35 achievements." },
];

export default function DownloadPage() {
  return (
    <main id="main-content">
      <JsonLd data={faqSchema(faqs)} />
      <section className={styles.hero}>
        <Image className={styles.heroImage} src="/images/characters/sal-fisher-official.webp" alt="Official close-up of Sal Fisher for the download platform guide" fill loading="eager" sizes="100vw" />
        <div className={`container ${styles.heroInner}`}><div><h1>Sally Face Download — <span>PC, Mobile & Console Editions</span></h1><p>Buying your first copy or picking up where Chapter One ended? Compare the Steam editions, check mobile requirements and find the right version for your device.</p><div className={styles.heroActions}><a className={`${primitives.button} ${primitives.buttonPrimary}`} href="#editions">Compare editions ↓</a><Link className={primitives.button} href="/download/android">Android & APK guide →</Link></div></div><aside className={styles.heroMeta} aria-label="Download guide highlights"><div><strong>10</strong><span>Storefronts covered</span></div><div><strong>PC</strong><span>Steam, Epic, GOG & more</span></div><div><strong>Mobile</strong><span>All five chapters</span></div></aside></div>
      </section>
      {/* 内页广告位 1：Hero 下方。 */}
      <div className="container"><AdSlot format="responsive" /></div>
      <div className={`container ${styles.content}`}>
        <section id="editions" className={field.panel}>
          <span className={field.kicker}>Steam · Buying guide</span>
          <h2>Which Sally Face edition do I need?</h2>
          {steamOptions.map(({ label, chapters, advice }) => (
            <div className={field.row} key={label}>
              <div><strong>{label}</strong><small>{chapters === "1" ? "Chapter 1" : `Chapters ${chapters}`}</small></div>
              <p>{advice}</p>
            </div>
          ))}
          <Link href="/sally-face-2#early-access">Episode Six starts a separate game. See how Early Access works →</Link>
        </section>
        <div className={field.pair}>
          <section className={field.panel} id="epic">
            <span className={field.kicker}>PC · Windows & macOS</span>
            <h2>Epic Games Store</h2>
            <p>Play with a controller, use cloud saves and track 35 achievements. If you change computers, check that the Epic client has finished syncing before you load your save.</p>
            <Link href="/achievements#platforms">Compare achievement tracking →</Link>
          </section>
          <section className={field.panel} id="ios">
            <span className={field.kicker}>iPhone & iPad · Version 1.5.56</span>
            <h2>Playing on iOS</h2>
            <p>All five chapters fit in a 981.2 MB download. You need iOS or iPadOS 15.6 or later. The app supports Game Center and Family Sharing for up to six people.</p>
            <details><summary>Languages and frame rate</summary><p>English, French, German, Italian, Japanese, Korean, Simplified Chinese and Traditional Chinese are available. Newer devices can run at 60 FPS. The pause screen drops to 30 FPS to conserve battery.</p></details>
            <Link href="/updates#ios-1-5-56">Read the iOS patch notes →</Link>
          </section>
        </div>
        <section className={primitives.section}><SectionTitle title="Where to get Sally Face" /><p className={styles.categoryLead}>Find your store below or read the <a href="#epic">Epic edition notes</a>. The game is rated M for Mature by the ESRB.</p><div className={styles.platformGrid}>{platforms.map((platform) => <article className={styles.platformCard} key={platform.label}><span className={styles.eyebrow}>{platform.note}</span><h3>{platform.label}</h3><p>{platform.detail}</p><a href={platform.href} target="_blank" rel="noreferrer">Official store →</a></article>)}</div></section>
        {/* 内页广告位 2：官方平台列表之后。 */}
        <AdSlot format="responsive" />
        <section className={primitives.section}><SectionTitle title="What Each Edition Includes" /><div className={styles.editionGrid}>{editions.map((edition) => <article className={styles.requirement} key={edition.title}><h3>{edition.title}</h3><p>{edition.detail}</p></article>)}</div><p className={styles.categoryLead}><a href={siteConfig.official.steamComplete} target="_blank" rel="noreferrer">Steam Complete Game bundle ↗</a> · <a href={siteConfig.official.pressKit} target="_blank" rel="noreferrer">Portable Moose Press Kit ↗</a></p></section>
        <section className={primitives.section}><SectionTitle title="Sally Face System Requirements" /><div className={styles.requirements}><article className={styles.requirement}><h3>Windows minimum (Steam)</h3><ul><li>Windows 10</li><li>x64 processor with SSE2 support</li><li>4 GB RAM</li><li>DirectX 11-capable graphics</li><li>600 MB available storage</li></ul></article><article className={styles.requirement}><h3>Mac & Linux minimum (Steam)</h3><ul><li>macOS X 10.8, or Ubuntu 14.04.5 LTS</li><li>Apple Silicon / x64 SSE2 on Mac; 2 GHz on Linux</li><li>4 GB RAM</li><li>Metal-capable Intel or AMD graphics on Mac</li><li>600 MB available storage</li></ul></article></div><p className={styles.categoryLead}>Steam is the source for the figures above. GOG’s Windows listing currently asks for 4 GB of storage. iOS needs version 15.6 or later; set aside about 1 GB on iPhone or iPad.</p></section>
        <section className={primitives.section}><SectionTitle title="Start Playing With the Right Page" /><div className={styles.guideGrid}><Link className={styles.guideCard} href="/chapters"><span className={styles.eyebrow}>Story order</span><h3>Start Chapter One</h3><p>Follow every Chapter with codes, items and missable moments in context.</p><span>Open Chapter routes →</span></Link><Link className={styles.guideCard} href="/achievements"><span className={styles.eyebrow}>Completion route</span><h3>Track all 35 achievements</h3><p>Steam’s 35-achievement list is documented here. Console and mobile trophy sets can differ.</p><span>Open achievement checklist →</span></Link><Link className={styles.guideCard} href="/sally-face-2"><span className={styles.eyebrow}>Sequel</span><h3>Sally Face 2 status</h3><p>Compare the November gameplay trailer with the August reveal and check the plans for Episode Six.</p><span>Open Sally Face 2 →</span></Link></div></section>
        <section className={primitives.section}><SectionTitle title="Frequently Asked Questions" /><FaqList faqs={faqs} /></section>
      </div>
    </main>
  );
}
