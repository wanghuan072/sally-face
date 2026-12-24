"use client";

import Link from "next/link";
import { useState } from "react";
import type { Solution } from "@/data/game/solutions";
import styles from "./reference.module.css";

type Entry = Pick<Solution, "id" | "chapter" | "title" | "input">;

export function CodeFinder({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase().replaceAll("'", "’");
  const matches = term ? entries.filter(({ title, input, chapter }) => {
    const text = `chapter ${chapter} ${title} ${input}`.toLowerCase();
    return text.includes(term) || (/^\d+$/.test(term) && input?.replace(/\D/g, "").includes(term));
  }) : [];
  return <div className={styles.finder}>
    <label htmlFor="find-code">Find a code</label>
    <input type="search" id="find-code" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try freezer, Henry or 4035364" />
    <span role="status">{term && (matches.length ? `${matches.length} matching entries` : "No match. Try a shorter name or browse the chapters below.")}</span>
    {matches.map(({ id, title, chapter, input }) => <a key={id} href={`#${id}`}>Ch. {chapter} · {title} <b>{input}</b></a>)}
    {!term && <div>Quick picks <a href="#desk">Desk</a> <a href="#freezer">Freezer</a> <a href="#shed">Shed</a> <a href="#pyramids">Pyramids</a> <Link href="/puzzles#teeth">Teeth puzzle →</Link></div>}
  </div>;
}
