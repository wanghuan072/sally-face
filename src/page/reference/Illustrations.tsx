import Image from "next/image";
import styles from "./illustrations.module.css";

type Scene = [frame: string, alt: string, heading: string, caption: string];

const chapters: Record<number, { codes: Scene; puzzles: Scene }> = {
  1: {
    codes: ["02", "Sal facing the green hospital door in his dream", "The door before the apartments", "The hospital keypad is part of Sal’s dream. If you’re already unpacking in 402, you’ve passed it. Keep the digits handy for a lock that appears years later."],
    puzzles: ["06", "Sal meeting Larry in his basement bedroom", "Two investigations in one building", "Larry can help you get into the crime scene. The Gear Boy opens a second trail of clues. Check the handheld between visits to the residents, before handing over the evidence."],
  },
  2: {
    codes: ["12", "The metal puzzle box with its rotating faces", "Read the box one face at a time", "Start with the long side facing you. Rotate to the short end, then to the opposite long side. If you can’t set the symbols yet, look beside David’s sofa for the missing cog."],
    puzzles: ["10", "Sal holding a glowing handheld in the apartment hallway", "Follow the glow", "Walk slowly past the doors. When the screen reacts, stop and investigate before moving to another floor. A signal marks a place to search. A completed encounter is what counts toward a seal."],
  },
  3: {
    codes: ["22", "Four number wheels on the classroom drawer", "Two locks, the same four digits", "At school, look above the blackboard for the desk clue. In the apartment, the marks beside the freezer follow a different system. Both combinations contain two ones, a three and a four."],
    puzzles: ["23", "Sal in the white room at the start of The Bologna Incident", "Before the school investigation", "The opening has two timed tasks. Read the lever hint and the number hint together before you start. Once you reach school, the puzzles switch to conversations and clues hidden in the classroom."],
  },
  4: {
    codes: ["28", "A television beside a stack of VHS decks", "From the gallery to the OTHERS tape", "The fourth gallery hides a second clue. Record the shapes exactly as drawn. You will use their individual stroke counts under the torn carpet in apartment 201."],
    puzzles: ["33", "The circular birdcage panel and the teeth beside it", "Look closely at the sockets", "The panel in room 502 has four outer sockets and one in the center. Inspect the tiny label before choosing a direction. Count your teeth and tapes before you commit to room 103."],
  },
  5: {
    codes: ["32", "The gates of Nockfell Cemetery", "Which side of the puzzle are you on?", "In Sal’s memories, solve the room controls to recover each pyramid. Back at the grave, Ash enters its sequence. Each cemetery visit uses a different group of presses."],
    puzzles: ["27", "Notes and equipment surrounding the investigation board", "Keep three separate counts", "Track the three pyramids for the story, six colored pieces for DOG and seven documents for Seeker of Knowledge. Finishing one set tells you very little about the other two."],
  },
};

export function SceneNote({ scene }: { scene: Scene }) {
  const [frame, alt, heading, caption] = scene;
  return <figure className={styles.scene}>
    <Image src={`/images/scenes/steam-${frame}.webp`} alt={alt} width={1280} height={720} sizes="(max-width: 720px) 92vw, 440px" />
    <figcaption><strong>{heading}</strong>{caption}</figcaption>
  </figure>;
}

export function ChapterScene({ chapter, mode }: { chapter: number; mode: "codes" | "puzzles" }) {
  return <SceneNote scene={chapters[chapter][mode]} />;
}

const diagrams: Record<string, [string, string][]> = {
  computer: [["D", "4"], ["I", "9"], ["A", "1"], ["N", "14"], ["E", "5"]],
  gallery: [["Top · Room 3", "8"], ["Middle · Room 2", "6"], ["Bottom · Room 1", "7"]],
  shed: [["Apartment", "403"], ["Dream door", "5364"], ["Enter together", "4035364"]],
  room: [["TV", "5023"], ["Mirror", "+ 7842"], ["Last clue", "+ 145"], ["Total", "13010"]],
  pyramids: [["First visit", "132 123"], ["Second visit", "313 221 311"], ["Third visit", "231 332 123 213"]],
  blades: [["Machine 1", "← ×1"], ["Machine 2", "→ ×2"], ["Machine 3", "← ×2"], ["Machine 4", "→ ×1"]],
  "white-room": [["Start right", "6269"], ["2", "63"], ["3", "663"], ["4", "47"], ["5", "96753"], ["Last", "9687"]],
  panel: [["3", "4"], ["4", "3"], ["2", "5"], ["6", "5"], ["9", "4"], ["7", "2"]],
  hexagons: [["Left", "5 presses"], ["Middle", "2 presses"], ["Right", "1 press"]],
  painting: [["Left", "1 press"], ["Middle", "1 press"], ["Right", "2 presses"]],
};

const colors = ["White", "Black", "Blue", "Red", "Green", "Purple"];

export function Diagram({ id }: { id: string }) {
  if (id === "teeth") return <figure className={styles.compass}>
    <span>South</span><span>East</span><span>Black</span><span>West</span><span>North</span>
  </figure>;
  if (id === "console") return <div className={styles.controls}>
    {["Bottom", "Top", "Middle"].map((position, i) => <div key={position}>
      <small>{["Left", "Center", "Right"][i]}</small>
      <span aria-hidden="true" /><b>{position}</b>Switch {i === 1 ? "↑" : "↓"}
    </div>)}
  </div>;
  if (id === "dog") return <ol className={styles.strip}>
    {colors.map((name, i) => <li key={name}><span style={{ background: name.toLowerCase() }} />{i + 1}. {name}</li>)}
  </ol>;
  const cells = diagrams[id];
  if (!cells) return null;
  return <div className={styles.diagram}>
    {id === "panel" && <p>Wall symbol above · Stroke count below</p>}
    {id === "white-room" && <p>Input order · Move left between groups</p>}
    {id === "pyramids" && <p>Read three presses at a time. Spaces mark groups within a single sequence.</p>}
    <div className={id === "gallery" ? styles.vertical : styles.strip}>
      {cells.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
    </div>
  </div>;
}
