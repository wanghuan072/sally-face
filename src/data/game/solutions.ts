export type Solution = {
  chapter: number;
  id: string;
  title: string;
  input?: string;
  hint: string;
  steps: string;
};

export const solutions: Solution[] = [
  {
    chapter: 1, id: "dream", title: "Hospital dream door", input: "5364",
    hint: "Look for one digit at a time as you move through the dream. The last clue is near the grave.",
    steps: "Enter the four digits in the order Sal encounters them. Keep this number in your notes. The backyard shed later uses it as the last four digits of a longer combination.",
  },
  {
    chapter: 1, id: "gear-boy", title: "Getting the Gear Boy running",
    hint: "Look through Sal’s things before you leave home. The handheld needs both power and a game.",
    steps: "Take the Gear Boy from Sal’s room, collect the batteries in the kitchen and search the basement for the cartridge. Open the device from your inventory. Check it again after paranormal encounters to play newly available stages before the investigation ends.",
  },
  {
    chapter: 1, id: "tea", title: "Getting past Charley",
    hint: "Charley needs a reason to stop watching the pony. Ask the resident of 103 for a drink.",
    steps: "Get Addison’s tea and combine it with one of the two in-game items. The sleeping aid leads to Go to Sleep. The laxative leads to Irritable Bowels. Once Charley is distracted, examine the pony and take the evidence to the detective. A second run is needed for the other outcome.",
  },
  {
    chapter: 2, id: "signals", title: "Super Gear Boy and the four seals",
    hint: "A reaction from the device tells you where to investigate. Finding a signal is only the start.",
    steps: "Bring Todd the scanner antenna from Larry’s room and the walkie-talkie for the upgrade. Sweep the apartments slowly. When the device reacts, stop, activate it and finish the encounter. Keep track of four completed seals. Before the final visit to 504, use the crowbar at 403 for Mrs. Sanderson’s optional scene.",
  },
  {
    chapter: 2, id: "box", title: "Larry’s metal puzzle box", input: "Linked squares → Four squares → Crescent",
    hint: "Inspect the chest in the tree house. A missing part is lying near the sofa in David’s apartment.",
    steps: "Fit the cog into the box. Read the Gear Boy symbols in reverse, starting on the long face you see first. Select the three-square mark with the outside squares joined, the two-by-two square on the short face, then the curved mark on the opposite long face. Open it, tell Larry, take the chip to Todd and return to Larry for the follow-up conversation.",
  },
  {
    chapter: 3, id: "blades", title: "White room blade levers", input: "Left ×1 · Right ×2 · Left ×2 · Right ×1",
    hint: "Check the starting heights of the blades. The first machine you pass as you run left needs only one pull.",
    steps: "From the starting position, use the left lever once at machine one. At the next machines pull right twice, left twice and right once. Run through the central door to reach the number groups while the timer is still running.",
  },
  {
    chapter: 3, id: "white-room", title: "Timed white room", input: "6269 · 63 · 663 · 47 · 96753 · 9687",
    hint: "The first group you reach when you run left is the last group on the wall.",
    steps: "Interleave the ghost’s two rows, filling the odd positions from the top row and the even positions from the bottom. Start on the right with 6269. Move left one position after each group. Keep the digits inside each group in their original order. The last two entries are the five-digit group and then 9687. Finish this timed route before the school investigation.",
  },
  {
    chapter: 3, id: "desk", title: "Mrs. Packerton’s classroom desk", input: "3141",
    hint: "Read the number above the blackboard. You need four digits of a familiar mathematical constant.",
    steps: "Read pi as 3.141 and leave out the decimal point. Use the resulting four digits on the desk drawer. The freezer later in the apartment uses the same digits in a different order.",
  },
  {
    chapter: 3, id: "travis", title: "Travis bathroom dialogue", input: "3 → 2 → 3 → 2",
    hint: "Take time to listen to Travis in private before moving on with the school investigation.",
    steps: "Start the bathroom conversation and count the answers from the top at each prompt. Choose the third, second, third and second responses. Let the conversation finish for Atonement.",
  },
  {
    chapter: 3, id: "computer", title: "Henry’s computer password", input: "491145",
    hint: "The clue in apartment 402 is a name. Try numbering the alphabet from A = 1.",
    steps: "Convert DIANE one letter at a time. D gives 4, I gives 9, A gives 1, N gives 14 and E gives 5. Join those values without spaces or leading zeroes and confirm the login before meeting Todd.",
  },
  {
    chapter: 3, id: "radio", title: "Packerton’s radio", input: "104.7",
    hint: "Check the tag in the refrigerator once the radio has power.",
    steps: "Read 1047 as a station frequency. Move the tuner to 104.7 and wait for the change in the room before trying the clock.",
  },
  {
    chapter: 3, id: "clock", title: "Apartment clock", input: "12:12",
    hint: "The goat gives the same number twice. Use one copy for each part of the time.",
    steps: "Tune the radio first. Change the hour to twelve and the minutes to twelve. Both hands pointing straight up would give 12:00, which leaves the puzzle unsolved.",
  },
  {
    chapter: 3, id: "freezer", title: "Packerton’s freezer", input: "1413",
    hint: "Compare the groups of blood marks with the reference sheet on the wall.",
    steps: "Read each group of dots and dashes separately. The first and third groups match. Enter the four decoded digits at the freezer and inspect what is inside.",
  },
  {
    chapter: 4, id: "gallery", title: "Beelzebub’s fourth gallery door", input: "867 · Top to bottom",
    hint: "Count the strokes in both symbols in each room. Check which end of the lock corresponds to room one.",
    steps: "Rooms one, two and three give 7, 6 and 8. Put 7 at the bottom, 6 in the middle and 8 at the top. That reads 867 from top to bottom. Once inside, record the six marks on the wall for a later lock.",
  },
  {
    chapter: 4, id: "shed", title: "Backyard shed · Also in Chapter 5", input: "4035364",
    hint: "Look for Todd’s note by the upstairs cabinets. You have seen both halves of this number before.",
    steps: "Join the murder-scene apartment number, 403, to the dream door code, 5364. Confirm all seven digits at the shed. Keep the same combination for Ash’s return in Memories and Dreams.",
  },
  {
    chapter: 4, id: "panel", title: "Apartment 201 floor panel", input: "435542",
    hint: "The wall in the fourth gallery gives you six shapes. Remember how you opened that room.",
    steps: "Use the knife at the torn carpet in 201. Count the strokes in each drawing of 342697 separately. Enter the resulting six counts from left to right and take the OTHERS tape before going into 103.",
  },
  {
    chapter: 4, id: "teeth", title: "Room 502 birdcage and five teeth",
    hint: "Look at the orientation of the manufacturer’s label before placing any teeth.",
    steps: "Open the cage and put the black tooth in the center. Rotate the compass half a turn. North goes below the center, south above, east on the left and west on the right. Match each remaining tooth to its direction. Check all five sockets before leaving.",
  },
  {
    chapter: 4, id: "barriers", title: "Breaking the apartment barriers",
    hint: "If Sal cannot act, look for something Larry can change on the other side.",
    steps: "Switch to Larry at each blocked floor and interact with the corresponding pillar. Return to Sal and use the guitar when the barrier becomes vulnerable. Work down from the roof, checking each newly accessible room for tapes before continuing. A missed input matters for a perfect performance run.",
  },
  {
    chapter: 5, id: "return", title: "Ash’s shed keypad", input: "4035364",
    hint: "The lock still uses the number from Todd’s note in The Trial.",
    steps: "Use the same seven digits from Chapter Four on Ash’s first visit. Start with apartment 403 and finish with the hospital dream code. Confirm the full entry to open the shed.",
  },
  {
    chapter: 5, id: "hexagons", title: "Cartoon house hexagons", input: "1 1 1 1 1 2 2 3",
    hint: "Number the controls from the left. Watch how a single press moves more than one shape.",
    steps: "From the original arrangement, press the first control five times, the middle twice and the last once. Already turned a dial? Use the second control to line up the first two arrows, turn them upright together with the first control, then point the last arrow up with the third.",
  },
  {
    chapter: 5, id: "room", title: "Todd’s locked room", input: "13010",
    hint: "Turn on the TV and run hot water at the bathroom sink. The mirror reveals another number.",
    steps: "Add the TV number 5023 and the mirror number 7842 to get 12865. Add the remaining 145. Enter the sum at Todd’s door, go upstairs and collect the pyramid from the table.",
  },
  {
    chapter: 5, id: "pyramids", title: "Three cemetery pyramids", input: "132123 · 313221311 · 231332123213",
    hint: "Return to the cemetery after each memory. Match the highlighted pyramid to its row on the note.",
    steps: "Treat each group as a separate visit. Start with the six presses on the first pyramid. Use the nine-press group on the second and the twelve-press group on the last. Follow the pairs of markings on the active faces if you lose your place.",
  },
  {
    chapter: 5, id: "arrows", title: "Polygon forest arrows", input: "1 1 2 2 3 3",
    hint: "The sun and moon tiles encode light and dark squares. Find both reference patterns in the forest.",
    steps: "Recreate each pattern on its matching grid to raise the three pillars. Number the arrow controls from left to right. Starting fresh, press each one twice so the linked rotations line up.",
  },
  {
    chapter: 5, id: "painting", title: "Cave painting", input: "1 2 3 3",
    hint: "Check the cave wall past Tala. These linked controls move different pairs than the forest pillars.",
    steps: "Inspect the painting to reveal the dials. From their starting positions press left once, middle once and right twice. Take the final pyramid back to the cemetery.",
  },
  {
    chapter: 5, id: "safe", title: "Temple safe", input: "1983",
    hint: "Read the document about the Devourers of God. Look for the year of initiation.",
    steps: "As Ash, enter the four-digit year in the safe. Take Jim’s letter to Lisa and read it before you leave. Opening the safe alone can leave your document collection incomplete.",
  },
  {
    chapter: 5, id: "dog", title: "Door five · DOG colors", input: "White → Black → Blue → Red → Green → Purple",
    hint: "Collect all six colored pieces across the changing art styles. The door checks the order as well as the colors.",
    steps: "Start with the two neutral colors, white before black. Follow with blue and red, then green and purple. If you lack a piece, check the far right of the clay landscape before entering the cave.",
  },
  {
    chapter: 5, id: "console", title: "Clay console", input: "3 1 2 · Down / Up / Down",
    hint: "The three sliders have a middle position. The switches underneath only have two positions.",
    steps: "Read from left to right. Move the sliders to bottom, top and middle. Set the outer toggles down and the middle toggle up. Listen for the door to unlock before leaving the console.",
  },
];
