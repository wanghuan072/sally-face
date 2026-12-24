"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { primaryNavigation } from "@/config/navigation";
import styles from "@/style/layout/site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeNavigation() {
    setOpen(false);
  }

  useEffect(() => {
    function dismiss(event: PointerEvent | FocusEvent) {
      if (!(event.target instanceof Node)) return;
      if (!header.current?.contains(event.target)) closeNavigation();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  const isCurrent = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header ref={header} className={styles.header} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (open) {
        closeNavigation();
        toggle.current?.focus();
      }
    }}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} href="/" aria-label="Sally Face Guide home">
          <Image src="/images/site-mark-v2.png" alt="" width={38} height={38} priority />
          <span>Sally Face</span>
        </Link>
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary navigation">
          {primaryNavigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={item.mobileOnly ? styles.mobileLink : styles.navLink}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}{item.mobileSuffix && <span className={styles.mobileSuffix}>{item.mobileSuffix}</span>}
            </a>
          ))}
        </nav>
        <Link className={styles.sequel} href="/sally-face-2">
          Sally Face 2
        </Link>
        <button
          ref={toggle}
          className={styles.menuButton}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
