import { SceneNote } from "./Illustrations";
import Image from "next/image";
import Link from "next/link";
import { GuideShell } from "./GuideShell";
import styles from "./reference.module.css";

const sections = [
  { id: "epilogue", name: "Epilogue checklist" },
  { id: "trial", name: "The Trial" },
  { id: "ritual", name: "The cemetery ritual" },
  { id: "temple", name: "The final battle" },
  { id: "aftermath", name: "Where the friends end up" },
  { id: "meaning", name: "What the ending means" },
];

const faqs = [
  { question: "How many endings does Sally Face have?", answer: "The five episodes lead to one main conclusion. Completing the earlier episodes fully unlocks an additional epilogue after the finale." },
  { question: "Does the choice of tea change the ending?", answer: "The two options award different achievements. You need both for full completion of Chapter One, but either route can advance the main story." },
  { question: "Can I save Sal by winning the trial?", answer: "No. The conviction and execution are fixed parts of the story. A perfect guitar performance affects achievements and leaves the trial outcome unchanged." },
  { question: "Is Episode Six the secret epilogue?", answer: "The epilogue belongs to Memories and Dreams. Episode Six begins Sally Face 2, a separate game that continues the story." },
];

export function EndingPage() {
  return <GuideShell mode="ending" sections={sections} faqs={faqs}>
    <section className={styles.story} id="epilogue">
      <span>Safe to read before the finale</span>
      <h2>How to unlock the secret epilogue</h2>
      <p>Sally Face has one main ending and an extra scene for completionists. The important check comes before you start the final chapter.</p>
      <ol>
        <li>Check for <strong>100% in each of Chapters 1–4</strong>. Use the <Link href="/achievements">achievement checklist</Link> to find gaps. The two tea outcomes in Chapter One require separate runs.</li>
        <li>Finish missing objectives, then begin a fresh run of <Link href="/guides/chapter-5-walkthrough">Memories and Dreams</Link> with those results in place.</li>
        <li>Finish Chapter Five and watch through the end. The extra scene and Epilogue achievement are separate from the no-death challenge, Escaping Death.</li>
      </ol>
      <details><summary>Still missing a collectible?</summary><p>Check the <Link href="/puzzles#panel">hidden OTHERS tape</Link> and <Link href="/puzzles#teeth">birdcage</Link> before entering 103. For the optional DOG scene in Chapter Five, use the <Link href="/codes#dog">six-color sequence</Link>.</p></details>
    </section>
    <aside className={styles.warning}><strong>Major spoilers below</strong><p>The next sections reveal the trial verdict, character deaths and final scenes of Chapters Four and Five.</p></aside>
    <section className={styles.story} id="trial">
      <span>01 / The Trial</span>
      <h2>Why did Sal kill the residents?</h2>
      <p>By the time Sal reaches Addison Apartments, Larry has died. The two friends can still work together across the divide. From Larry’s side of the building, the growth covering the residents is visible. Sal uses his guitar to break through the barriers separating them from the source.</p>
      <p>In room 103, Sal confronts the entity inside Terrence Addison. Defeating it leaves a terrible question. What happens to the people it has already reached? Terrence tells Sal the infection will spread unless the infected residents die. Sal accepts that judgment and kills them, including members of his own family.</p>
      <figure><Image src="/images/walkthrough/addison-apartments.webp" alt="Addison Apartments, the setting of Sal and Larry’s investigation" width={880} height={495} /><figcaption>The building that gave Sal his first friends in Nockfell becomes the scene of his trial’s central accusation.</figcaption></figure>
      <SceneNote scene={["03", "Sal speaking with Dr. Enon across a desk", "Who gets to tell Sal’s story?", "The interviews with Dr. Enon frame the memories we play through. By the time Sal faces the court, we have seen the same events from inside his account. The people judging him have only the account itself."]} />
      <h3>Why Ash’s photograph comes too late</h3>
      <p>Ash sees the aftermath without seeing the infestation Larry saw. The court hears a story about ghosts and possession from the person responsible for the killings. The cult’s interference makes Sal’s chance of a fair hearing even smaller.</p>
      <p>When <Link href="/characters/ashley-campbell">Ash</Link> finally photographs Larry’s ghost, she has a way to show someone else what Sal has been describing. She reaches the prison too late. Sal is executed, and the photograph cannot bring him back.</p>
      <Link href="/chapters/chapter-4-the-trial#ending">Revisit the Chapter Four ending →</Link>
    </section>
    <section className={styles.story} id="ritual">
      <span>02 / Memories and Dreams</span>
      <h2>How does Sal return?</h2>
      <p>Ash and Neil keep investigating the cult. Their mysterious contact supplies three pyramids. The game alternates between Ash at the cemetery and Sal moving through memories rendered in different art styles. Each time Sal recovers a pyramid, Ash can activate its counterpart at his grave.</p>
      <SceneNote scene={["32", "Sal and Larry outside the cemetery gates", "A place that changes meaning", "Sal and Larry once stood outside these gates together. Later, Ash works at Sal’s grave while he searches through memories. The cemetery becomes a place where the living and the dead can still work together."]} />
      <p>Jim Johnson helps Sal understand how to move between these spaces. The ritual finally gives Sal a connection to the physical world through Ash. His presence transforms her arm, which she can use against the cult. Sal’s original body remains dead.</p>
      <p>The <Link href="/puzzles#pyramids">pyramid puzzles</Link> make that relationship playable. You can do everything correctly in one world and still need the other person to take the next step.</p>
    </section>
    <section className={styles.story} id="temple">
      <span>03 / The final descent</span>
      <h2>Why the last fight keeps changing hands</h2>
      <p>At the temple, the cult is using Todd for its ritual. Ash fights her way to the central chamber while Sal encounters a hooded figure on the other side. The figure is Larry. He believes he can reach Todd if Sal can hold back the darkness.</p>
      <p>The fight moves between three perspectives. Ash can strike the threat in the physical world. Sal uses the guitar against the advancing shadows. Larry gets close enough to speak to Todd. Together they interrupt the ritual and free their friend.</p>
      <SceneNote scene={["30", "Larry’s message on Sal’s flip phone", "A message Sal could not answer in time", "In The Trial, Sal rushes to Larry after a frightening message and arrives too late to save him. In the temple their roles change. Larry is the one who can reach Todd, and this time Sal can give his friend the time he needs."]} />
      <h3>What was Travis doing?</h3>
      <p><Link href="/characters/travis-phelps">Travis</Link> was the contact helping Ash and Neil from inside the cult. In the confrontation he turns on his father, Kenneth Phelps. Both fall into the pit. The secret help he provided earlier explains how the group obtained the tools that made this confrontation possible.</p>
    </section>
    <section className={styles.story} id="aftermath">
      <span>04 / After the battle</span>
      <h2>What happens to the four friends?</h2>
      <div className={styles.cast}>
        <Link href="/characters/sal-fisher"><Image src="/images/characters/sal-fisher-canonical.webp" alt="" width={420} height={220} sizes="(max-width: 620px) 88vw, 390px" /><strong>Sal Fisher →</strong>His execution stands. His connection to Ash lets him act in the living world again.</Link>
        <Link href="/characters/ashley-campbell"><Image src="/images/characters/ashley-campbell-canonical.webp" alt="" width={420} height={220} sizes="(max-width: 620px) 88vw, 390px" /><strong>Ash Campbell →</strong>She survives with Sal bound to her. The friend who once needed proof now carries it with her.</Link>
        <Link href="/characters/larry-johnson"><Image src="/images/characters/larry-johnson-canonical.webp" alt="" width={420} height={220} sizes="(max-width: 620px) 88vw, 390px" /><strong>Larry Johnson →</strong>His spirit helps rescue Todd and then disappears. Where he goes remains an open question.</Link>
        <Link href="/characters/todd-morrison"><Image src="/images/characters/todd-morrison-canonical.webp" alt="" width={420} height={220} sizes="(max-width: 620px) 88vw, 390px" /><strong>Todd Morrison →</strong>He survives the possession. The rescue ends the immediate threat to him, but rebuilding his life will take longer.</Link>
      </div>
      <details><summary>Reveal the extra epilogue</summary><p>The extra scene pulls back from the friends to the rest of the world. Roughly a third of humanity has been lost to the darkness. The group stopped the ritual, yet the damage reaches far beyond Nockfell. That scale is the biggest piece of context a first playthrough can miss.</p></details>
    </section>
    <section className={styles.story} id="meaning">
      <span>Interpretation · One reading of the ending</span>
      <h2>From witnessing to believing</h2>
      <p>Think back to Sal showing Larry the Gear Boy. A private encounter becomes something the friends can investigate together. Todd improves the device. Ash later tries to do the same thing with a camera. Each object offers a different answer to the question of how to share an experience that only one person can see.</p>
      <p>The tragedy of the trial is timing. By the time Ash can show the world a ghost, the person she wanted to save is gone. The finale gives her another chance to act, this time by trusting Sal before she can explain what is happening. The switch between playable characters lets us experience that trust from both sides.</p>
      <SceneNote scene={["07", "House of the Wretched on Sal’s Gear Boy", "The first screen worth revisiting", "Go back to the moment you first play House of the Wretched. Sal can hold a hidden world in his hands, but a friend standing beside him still needs a way to see it. By the finale, that gap between seeing and believing has shaped the fate of the entire group."]} />
      <h3>What remains for Episode Six?</h3>
      <p>The fate of Larry’s spirit, the limits of Sal and Ash’s connection and the survivors’ future are still open questions. The original game leaves those threads in place for a continuation.</p>
      <Link href="/sally-face-2">See what’s confirmed for Sally Face 2 →</Link>
    </section>
  </GuideShell>;
}
