import news from "@/style/page/content/news.module.css";
import Image from "next/image";
import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { AuthorByline } from "@/components/common/AuthorByline";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { updates } from "@/data/updates";
import { JsonLd } from "@/seo/JsonLd";
import { breadcrumbSchema, collectionSchema } from "@/seo/schema";
import { tdk } from "@/seo/tdk";
import styles from "@/style/page/content/article.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function UpdatesPage() {
  const { title, description, path } = tdk.updates;
  const items = updates.map(({ title, id }) => ({ name: title, path: `${path}#${id}` }));
  const collection = collectionSchema(title, description, path, items);
  const breadcrumbs = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Updates", path }]);

  return (
    <main id="main-content">
      <JsonLd data={[{ ...collection, dateModified: siteConfig.newsUpdated }, breadcrumbs]} />
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Updates" }]} />
          <div className={styles.heroGrid}>
            <div>
              <h1>Sally Face Updates <span>Patch Notes & Sequel News</span></h1>
              <p className={styles.lead}>Check which version fixed a puzzle or achievement on your platform, or compare the Sally Face 2 announcements. Pick a platform to jump to its latest entry.</p>
              <nav className={news.jump} aria-label="Latest update by platform">
                <a href="#android-december">Android</a>
                <a href="#ios-1-5-56">iPhone & iPad</a>
                <a href="#steam-1-5-53">Steam</a>
                <a href="#gameplay-trailer">Sally Face 2</a>
              </nav>
              <AuthorByline updated={siteConfig.newsUpdated} />
            </div>
            <div className={styles.heroImage}>
              <Image src="/images/sally-face-2/sally-face-2-screenshot-1.webp" alt="Sally Face 2 preview from Portable Moose" fill loading="eager" sizes="(max-width: 768px) 100vw, 440px" />
            </div>
          </div>
        </div>
      </header>
      <div className="container"><AdSlot format="responsive" /></div>
      <div className={`container ${styles.layout}`}>
        <section>
          <h2>2026 update history</h2>
          <div className={news.history}>
            {updates.map(({ id, date, title, tag, summary, note, link }) => (
              <article key={id} id={id} className={news.entry}>
                <div className={news.stamp}>
                  <span className={news.label}>{tag}</span>
                  <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                </div>
                <h3>{title}</h3>
                <p>{summary}</p>
                <p className={news.note}>{note}</p>
                <Link href={link.href}>{link.label} →</Link>
              </article>
            ))}
          </div>
        </section>
        <aside className={styles.sidebar}>
          <section className={styles.sidePanel}>
            <h2>Stuck in a chapter?</h2>
            <nav aria-label="Find a fix">
              <a href="#ios-1-5-56">Dark screen or spinning TV</a>
              <a href="#ios-1-5-55">Missing achievements</a>
              <a href="#ios-1-5-51">CLUMPY freezes or 60 FPS</a>
              <a href="#ios-1-5-54">Can’t exit CLUMPY</a>
              <a href="#steam-1-5-53">Characters stop walking</a>
            </nav>
          </section>
          <section className={styles.sidePanel}>
            <h2>Before you replay</h2>
            <p>Match your platform first. The same puzzle can behave differently on a touchscreen and a PC.</p>
            <p>Keep your current save while you check the patch notes. If the issue is a missed item, look up the last point where you can still collect it.</p>
            <nav><Link href="/guides">Browse walkthroughs →</Link></nav>
          </section>
        </aside>
      </div>
      <div className="container"><AdSlot format="responsive" /></div>
    </main>
  );
}
