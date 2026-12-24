import news from "@/style/page/content/news.module.css";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { tdk } from "@/seo/tdk";
import { AuthorByline } from "@/components/common/AuthorByline";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { FaqList } from "@/components/common/FaqList";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/seo/JsonLd";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/seo/schema";
import primitives from "@/style/common/primitives.module.css";
import styles from "@/style/page/content/article.module.css";

type TimelineItem = {
  when: string;
  title: string;
  detail: string;
  href?: string;
  highlight?: boolean;
};

type TimelineEra = {
  era: string;
  items: TimelineItem[];
};

const faqs = [
  { question: "What is the Sally Face 2 release date?", answer: "Portable Moose has yet to announce a date. August 16, 2026 was the announcement date. The November gameplay trailer gave no release window." },
  { question: "Can I play Episode Six with the original Season Pass?", answer: "The original pass covers Episodes Two through Five. Episode Six opens Sally Face 2, which has its own Steam listing and purchase." },
  { question: "Will Early Access start with Episode Six?", answer: "Yes. Steam’s Early Access FAQ says the first drop is Sally Face 2, Episode Six — a direct continuation of the original story. Later episodes are planned one at a time under the same purchase. The full sequel episode count has not been published." },
  { question: "Is Sally Face 2 a Season Pass like the original?", answer: "No. Portable Moose is using Early Access so the sequel can stay episodic under one purchase, instead of a base game plus separate Season Pass builds." },
  { question: "How long will Sally Face 2 stay in Early Access?", answer: "No timeframe is set in stone. Steam currently quotes a hope of less than one year, with more detail closer to launch. That hope is not a confirmed window." },
  { question: "Will the price go up after Early Access?", answer: "Yes. Steam says the price is planned to be lower during Early Access and to increase afterward. No dollar amount has been published." },
  { question: "Should I finish Sally Face before playing the sequel?", answer: "Yes, if you want to experience the story in order. Episode Six picks up after Memories and Dreams, and even the sequel’s premise can give away parts of the finale." },
  { question: "What platforms will Sally Face 2 be on?", answer: "Steam Early Access is first (Windows, macOS and Linux). The Press Kit says consoles and mobile will follow. No console SKUs or mobile store pages exist yet." },
  { question: "Who is developing Sally Face 2?", answer: "Portable Moose. Steve Gabry wrote the outline, then hired Michael Thomas (programming), Emily Zahn (backgrounds) and Katie Tealwen (character art and animation), expanding from a solo studio to a four-person team." },
  { question: "Does Sally Face 2 use AI-generated content?", answer: "No. The Press Kit, Steam page and Portable Moose press release all say the game is hand-crafted by humans, with no AI-generated content." },
  { question: "What is the Sally Face timeline from Episode One to Sally Face 2?", answer: "Gabry first sketched Sally Face around 2006–2007 as a darker 1990s-style cartoon. The cartoon never shipped. In 2015 he rewrote it as a five-episode adventure game. Episode One: Strange Neighbors launched on August 16, 2016, and the original five chapters ran through 2019. Portable Moose announced Sally Face 2 on August 16, 2026. Steam Early Access is planned to start with Episode Six. The sequel’s release date is still TBD." },
];

const features = [
  "A side-scrolling, narrative-driven adventure",
  "Challenging puzzles, with a hint system if you need help",
  "Inspired by 1990s cartoons and personal nightmares",
  "Hand-crafted by humans — no AI-generated content",
];

const history: TimelineEra[] = [
  {
    era: "2006–2014",
    items: [
      { when: "2006–2007", title: "A sketch named Sally Face", detail: "Gabry has written that, around 2006 and 2007, a creepy sketch and the name “Sally Face” arrived together. He later tied that drawing to an odd dream from his college years." },
      { when: "2007", title: "Sal, Larry and the apartments", detail: "Over the following weeks he imagined a boy in a building of odd tenants, and a cape-wearing friend in the basement. That pairing became Sal and Larry." },
      { when: "2007", title: "A darker 1990s cartoon", detail: "Within months he had a backstory, a cast and a world. The first sewn-on face became a prosthetic mask. He wanted the look of 1990s Nicktoons with darker, more mature stories." },
      { when: "2007", title: "An internet cartoon that fell apart", detail: "Gabry tried to gather artist and animator friends for an online cartoon. Nobody could commit, the project collapsed, and the idea sat unused for years." },
    ],
  },
  {
    era: "2015–2019",
    items: [
      { when: "2015", title: "From cartoon to adventure game", detail: "The concept returned as a game instead of a cartoon. He rewrote it as a five-episode story and began Episode One in his free time as Portable Moose." },
      { when: "16 Aug 2016", title: "Episode One: Strange Neighbors", detail: "Sally Face Episode One launched. Portable Moose marks this date as the series’ starting anniversary.", href: "/chapters/chapter-1-strange-neighbors" },
      { when: "2016–2019", title: "Five chapters, one developer", detail: "Gabry released the original story across five episodes, making the art, music, narrative and design himself.", href: "/chapters" },
    ],
  },
  {
    era: "2021–2025",
    items: [
      { when: "21 Jan 2021", title: "Nintendo Switch and a physical run", detail: "With help from Michael Thomas, the complete game reached Nintendo Switch. Super Rare Games produced a limited physical edition." },
      { when: "2021–2023", title: "Sally Face 2 outline", detail: "While porting the original game and working on other projects, Gabry wrote the outline for the sequel." },
      { when: "15 Apr 2022", title: "PlayStation and Xbox", detail: "The original game arrived on PlayStation and Xbox. The technical port was handled by The Knights of Unity." },
      { when: "2022–2024", title: "Board game and art book", detail: "Maestro Media published the Strange Nightmares board game. Titan Books published the official art book in 2024." },
      { when: "2024", title: "Sequel pre-production", detail: "Gabry began pre-production on Sally Face 2." },
      { when: "2025", title: "A team of four", detail: "Michael Thomas joined as the first hire. After more than 10,000 applications, Emily Zahn and Katie Tealwen joined for backgrounds and character art." },
    ],
  },
  {
    era: "2026–",
    items: [
      { when: "16 Aug 2026", title: "Tenth anniversary and Sally Face 2", detail: "On the tenth anniversary of Episode One, the original game launched on iOS and Android, and Portable Moose announced Sally Face 2 with a teaser and a Steam wishlist page." },
      { when: "20 Nov 2026", title: "Gameplay trailer at the Horror Game Awards", detail: "GameTrailers published the fall showcase video. IGN followed on November 28.", href: "#trailer", highlight: true },
      { when: "Next", title: "Episode Six in Early Access", detail: "Steam’s plan is to open Early Access with Sally Face 2, Episode Six, under one purchase. The sequel’s release date remains TBD." },
    ],
  },
];

export default function SallyFace2Page() {
  const { path, title, description } = tdk.sequel;
  const dateModified = siteConfig.newsUpdated;
  const image = "/images/sally-face-2/sally-face-2-screenshot-3.webp";

  return (
    <main id="main-content">
      <JsonLd data={[articleSchema({ title, description, path, image, dateModified }), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Sally Face 2", path }]), faqSchema(faqs)]} />
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sally Face 2" }]} />
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Episode Six · Steam Early Access</p>
              <h1>Sally Face 2 <span>Release Date & Gameplay Trailer</span></h1>
              <p className={styles.lead}>Sally Face 2 opens with Episode Six, continuing the story after Memories and Dreams. The November gameplay trailer is out. The Steam release date is still unannounced.</p>
              <AuthorByline updated={dateModified} />
              <div className={styles.heroActions}>
                <a className={`${primitives.button} ${primitives.buttonPurple}`} href="#early-access">How Early Access works</a>
                <a className={primitives.button} href="#trailer">Compare previews</a>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image src={image} alt="Official Sally Face 2 screenshot from Portable Moose" fill loading="eager" sizes="(max-width: 768px) 100vw, 440px" />
            </div>
          </div>
        </div>
      </header>
      {/* 内页广告位 1：Hero 下方。 */}
      <div className="container"><AdSlot format="responsive" /></div>
      <div className={`container ${styles.layout}`}>
        <article className={styles.article}>
          <section className={styles.quickAnswer}>
            <strong>Looking for Episode Two?</strong>
            <p><Link href="/chapters/chapter-2-the-wretched">The Wretched</Link> is the second chapter of the original game. Sally Face 2 is a separate sequel that begins after <Link href="/guides/chapter-5-walkthrough">Episode Five</Link>.</p>
          </section>

          <section className={styles.section} id="overview">
            <h2>Sally Face 2 Overview</h2>
            <p>Portable Moose describes the sequel as a single-player, side-scrolling, narrative-driven adventure. After the climax of the original game, a group of friends try to find meaning in a world broken by darkness. The official press release asks players to guide Sal and his three friends through that setting. The teaser is only a small taste of what is coming.</p>
            <blockquote className={styles.quote}>
              “Sally Face 2 is much more ambitious than the original, pushing the boundaries on art and tech beyond what was possible with the first game. The teaser is only a small taste of what’s to come.”
              <cite>Steve Gabry, Portable Moose press release, 16 August 2026</cite>
            </blockquote>
            <ul className={styles.features}>
              {features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>

          <section className={styles.section} id="trailer">
            <h2>Two looks at Sally Face 2</h2>
            <div className={news.previews}>
              <article>
                <Image src="/images/sally-face-2/sally-face-2-screenshot-2.webp" alt="Sally Face 2 preview artwork" width={640} height={360} />
                <time dateTime="2026-08-16">August 16, 2026</time>
                <h3>Anniversary teaser</h3>
                <p>Ten years after Strange Neighbors, the first glimpse of the sequel gave the ending of Episode Five a new context. Sal and three friends have to find their way through a world reshaped by darkness.</p>
              </article>
              <article>
                <Image src="/images/sally-face-2/sally-face-2-screenshot-4.webp" alt="Sally Face 2 gameplay preview" width={640} height={360} />
                <time dateTime="2026-11-20">November 20, 2026</time>
                <h3>Gameplay trailer</h3>
                <p>The Horror Game Awards preview shifts the focus to how you explore that world. The side-scrolling adventure returns, and players who get stuck on puzzles will have a new option for hints.</p>
              </article>
            </div>
            <p className={news.note}>Seen a November 28 date? That’s when IGN shared the same gameplay trailer. The two November dates refer to one preview.</p>
          </section>

          {/* 内页广告位 2：概览与预览对比两个完整区块之后。 */}
          <AdSlot format="responsive" />

          <section className={styles.section} id="release">
            <h2>Sally Face 2 Release Date</h2>
            <p>Portable Moose has yet to announce when Episode Six will launch. The first date to look for is the start of Steam Early Access. A second milestone will be the release of the complete game.</p>
            <p>The studio hopes to spend less than a year in Early Access. That estimate starts when Episode Six becomes playable, so counting forward from the August reveal won’t give you a launch date.</p>
          </section>

          <section className={styles.section} id="story">
            <h2>Story, Characters & What Is Confirmed</h2>
            <p>The confirmed premise: after the haunting climax of Sally Face, the sequel continues with a group of friends struggling to find meaning in a world broken by darkness. “When everything falls apart… When even death holds no solace… What’s left to hold on to?” Steam’s Early Access FAQ adds that Episode Six is a direct continuation of the original story.</p>
            <p>Official screenshots show returning visual motifs and new character designs. Portable Moose has not published a complete cast list. Treat unofficial teaser identifications and plot recaps as speculation.</p>
            <details className={news.replay}>
              <summary>What to revisit before Episode Six · Original game spoilers</summary>
              <p>Start with <Link href="/guides/chapter-2-walkthrough">The Wretched</Link> for Todd’s work on the Super Gear Boy. Watch how the device changes what Sal can learn from the residents of Addison Apartments.</p>
              <p>In <Link href="/guides/chapter-4-walkthrough">The Trial</Link>, follow the VHS tapes before the final stretch. Then revisit the shifts in perspective in <Link href="/guides/chapter-5-walkthrough">Memories and Dreams</Link>. Pay attention to what Ash can see and what Sal can reach.</p>
            </details>
          </section>

          <section className={styles.section} id="early-access">
            <h2>Early Access Plan</h2>
            <p>Steam Early Access is the first announced stage. Portable Moose wants the sequel to stay episodic under one purchase, after the original’s base game plus Season Pass created extra builds and player confusion. The plan is to launch one episode at a time and fix bugs between episodes.</p>
            <ul className={styles.features}>
              <li>The first Early Access drop is Sally Face 2, Episode Six.</li>
              <li>Later episodes are added over time; the finished game is planned to contain all sequel episodes.</li>
              <li>The price is planned to be lower during Early Access and to increase afterward. No price has been listed yet.</li>
              <li>The story and structure are set in stone. Community feedback is for difficulty and bugs, through the Steam forums.</li>
            </ul>
          </section>

          <section className={styles.section} id="gameplay">
            <h2>Platforms & System Requirements</h2>
            <p>Steam lists Windows, macOS and Linux for Early Access. Consoles and mobile are planned later; those store pages do not exist yet. Steam currently lists English for interface and subtitles, and a content warning of strong language, violence, blood and gore, which the Press Kit marks as subject to change.</p>
            <div className={styles.reqGrid}>
              <article>
                <h3>Windows</h3>
                <ul>
                  <li>Windows 10</li>
                  <li>x64 processor with SSE2</li>
                  <li>4 GB RAM</li>
                  <li>DirectX 11-capable GPU</li>
                  <li>4 GB available storage</li>
                </ul>
              </article>
              <article>
                <h3>macOS</h3>
                <ul>
                  <li>macOS X 10.8</li>
                  <li>Apple Silicon or x64 with SSE2</li>
                  <li>4 GB RAM</li>
                  <li>Metal-capable Intel or AMD GPU</li>
                  <li>4 GB available storage</li>
                </ul>
              </article>
              <article>
                <h3>Linux</h3>
                <ul>
                  <li>Ubuntu 14.04.5 LTS</li>
                  <li>2 GHz processor</li>
                  <li>4 GB RAM</li>
                  <li>4 GB available storage</li>
                </ul>
              </article>
            </div>
            <p>Figures above are Steam’s current minimums for the sequel listing. They can change before launch.</p>
          </section>

          <section className={styles.section} id="timeline">
            <h2>Sally Face Timeline: From a Sketch to Sally Face 2</h2>
            <p>Follow the series from Steve Gabry’s early sketches through the original five episodes, console ports and the first public footage of the sequel.</p>
            <div className={styles.eras}>
              {history.map((group) => (
                <div className={styles.era} key={group.era}>
                  <header className={styles.eraHead}>
                    <h3>{group.era}</h3>
                  </header>
                  <div className={styles.timeline}>
                    {group.items.map((item) => (
                      <article className={`${styles.timelineItem} ${item.highlight ? styles.timelineHighlight : ""}`} key={`${group.era}-${item.when}-${item.title}`}>
                        <span className={styles.timelineNode} aria-hidden="true" />
                        <strong>{item.when}</strong>
                        <div>
                          <h4>{item.href?.startsWith("#") ? <a href={item.href}>{item.title}</a> : item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h4>
                          <p>{item.detail}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} id="gallery">
            <h2>Official Preview Gallery</h2>
            <div className={styles.gallery}>
              {[1, 3, 5].map((number) => (
                <div className={styles.galleryItem} key={number}>
                  <Image src={`/images/sally-face-2/sally-face-2-screenshot-${number}.webp`} alt={`Official Sally Face 2 preview screenshot ${number}`} fill sizes="(max-width: 768px) 100vw, 300px" />
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} id="faq">
            <h2>Questions Players Ask</h2>
            <FaqList faqs={faqs} />
          </section>
        </article>

        <aside className={styles.sidebar}>
          <section className={styles.sidePanel}>
            <h2>On This Page</h2>
            <nav>
              <a href="#overview">Overview</a>

              <a href="#trailer">Gameplay trailer & teaser</a>
              <a href="#release">Release date</a>
              <a href="#story">Story & characters</a>
              <a href="#early-access">Early Access plan</a>
              <a href="#gameplay">Platforms & specs</a>
              <a href="#timeline">Series timeline</a>
              <a href="#gallery">Preview gallery</a>
              <a href="#faq">FAQ</a>
            </nav>
          </section>
          <section className={styles.sidePanel}>
            <h2>Quick Facts</h2>
            <p><strong>Announced:</strong> 16 Aug 2026</p>
            <p><strong>Release:</strong> TBD</p>
            <p><strong>First drop:</strong> Episode Six</p>
            <p><strong>First platform:</strong> Steam Early Access</p>
            <p><strong>Players:</strong> Single-player</p>
            <p><strong>Languages listed:</strong> English</p>
            <p><strong>Developer:</strong> Portable Moose</p>
          </section>
          <section className={styles.sidePanel}>
            <h2>Catch Up</h2>
            <nav>
              <Link href="/updates">Game updates & patch notes →</Link>
              <Link href="/download">Original game stores →</Link>
              <Link href="/ending-explained">Original ending explained →</Link>
              <Link href="/chapters">Original five chapters →</Link>
              <Link href="/characters">Character profiles →</Link>
              <Link href="/achievements">Achievement checklist →</Link>
            </nav>
          </section>
        </aside>
      </div>
    </main>
  );
}
