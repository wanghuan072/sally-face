export const mobileNotes: Record<number, { title: string; action: string; check: string; patch?: string }> = {
  1: {
    title: "The Gear Boy screen goes dark",
    action: "Check the batteries and the basement cartridge before starting the minigame. Near the end of the first sequence, pause for the movement cue when the screen darkens.",
    check: "On iPhone and iPad, version 1.5.56 added guidance here. If the TV in Sal’s room starts spinning, the same update addresses that visual bug.",
    patch: "ios-1-5-56",
  },
  2: {
    title: "The Super Gear Boy prompt is missing",
    action: "Finish Todd’s upgrade first. Walk to the signal, release the movement control and wait for the interaction prompt before using the device.",
    check: "Keep a tally of the four seals. If a signal has already been cleared, move to the next location. Check your tally before leaving the apartments.",
  },
  3: {
    title: "CLUMPY won’t close after a run",
    action: "A score screen means the run has ended. Release the play controls and try the exit control. If the game froze before scoring, note where it stopped before trying again.",
    check: "On iOS, 1.5.51 addressed a freeze during play. Version 1.5.54 fixed the touchscreen exit after completion and included a possible fix for Larry’s talking animation.",
    patch: "ios-1-5-54",
  },
  4: {
    title: "Sal disappears behind the guitar overlay",
    action: "If the image changes as soon as Sal equips the guitar, check whether the note prompts still advance. A drawing glitch can look like a missed input.",
    check: "The iOS 1.5.56 update corrected this overlay. Before entering room 103, check for all five teeth and nine tapes so a collection replay won’t interrupt your guitar run.",
    patch: "ios-1-5-56",
  },
  5: {
    title: "Check the color pieces before door five",
    action: "Count six pieces before you tap the fifth door. On a small display, take a screenshot of each color as you collect it so you can compare the set without losing your place.",
    check: "Keep the DOG objective separate from Escaping Death. The pieces matter for DOG, while a Game Over breaks the clean run for Escaping Death. Check both before finishing.",
  },
};
