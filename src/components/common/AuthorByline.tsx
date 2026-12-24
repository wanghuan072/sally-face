import { siteConfig } from "@/config/site";
import styles from "@/style/common/author-byline.module.css";

function updatedMonth(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date(`${isoDate}T00:00:00`));
}

export function AuthorByline({ updated = siteConfig.contentUpdated }: { updated?: string }) {
  return (
    <p className={styles.byline}>
      <span>By {siteConfig.author.name}</span>
      <span>Updated {updatedMonth(updated)}</span>
    </p>
  );
}
