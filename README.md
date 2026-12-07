# Unit 3 Practice

A self-contained practice site for CP Biology Unit 3: The Energy of Life (Photosynthesis,
Cellular Respiration and Homeostasis). No build step, no dependencies. Open `index.html` by
double-clicking it, or host the folder on GitHub Pages.

## What is in it

**65 questions in seven sections**

| Section | Questions |
|---|---|
| Cellular Respiration Overview | 10 |
| Glycolysis, Krebs & ETC | 10 |
| Fermentation | 10 |
| Photosynthesis & Chloroplast | 10 |
| Light Reactions & Calvin Cycle | 10 |
| Homeostasis & Feedback | 10 |
| Homeostasis in Plants | 5 |

**Three tabs**

1. **Practice Test.** Section filters plus Mixed, Missed only and Flagged, with live counts.
   Toggles for Unseen first (on by default), Shuffle questions and Shuffle answers. Each
   question card has a Flag button, a progress bar, and a line naming the section and topic.
   Students answer first and find out after: no hint, no answer and no reasoning appears
   before they commit.
2. **Additional Practice Tools.** Vocabulary flashcards (38 Unit 3 terms), root words,
   a Distractor Autopsy built mechanically from all 195 wrong answers in the bank, and a
   sorting drill that asks whether a clue belongs to photosynthesis, cellular respiration or
   both. The section chips filter the Distractor Autopsy only.
3. **My Review.** Sub-filters for Missed, Flagged, All answered and Correct. Each entry shows
   the question, what the student chose, the correct answer, both explanations, and where to
   go and review it.

**Every option carries an explanation**, right answers and wrong answers alike. On a correct
answer only that explanation opens; on a wrong answer all of them open, because knowing why
the distractors fail is most of the learning. Every answer ends with a **Where to review this**
line pointing at the specific notes, lab or station the question came from.

Progress is kept in the browser's local storage. It survives a reload, it does not sync between
devices, and it never reaches you. Reset progress is a two-step button, so nothing is erased
by accident.

## Where the questions came from

**Every question was written fresh from your unit materials. None of your live quiz or exam
items were reused.** Your Google Forms quizzes and the Unit 3 Exam are active assessments and
were deliberately left untouched. The questions were built from:

- Cellular Respiration doodle notes (blank and completed)
- Cellular Respiration Reading and its key
- Photosynthesis doodle notes (blank and completed)
- Photosynthesis Stations key, all 8 stations
- Photosynthesis Virtual Lab key (HHMI)
- Homeostasis doodle notes and key
- 3.10 Feedback Mechanisms slides
- Homer-ostasis Lab directions
- How Plants Maintain Homeostasis reading, and the Modeling Homeostasis in Plants key

## Putting it on GitHub Pages

1. Create a **new repository** and make sure it is set to **Public**. Pages is only free on
   public repos.
2. Click **Add file**, then **Upload files**.
3. Select **the files themselves**, not the folder that contains them. Open the folder, select
   all ten files inside it, and drag those across.
4. Commit.
5. Go to **Settings**, then **Pages**. Under Source choose **Deploy from a branch**, pick
   `main` and the `/ (root)` folder, and Save.
6. Give it a minute, then reload. Your link appears at the top of that Settings page.

**Troubleshooting.** If the page loads but no questions ever appear, you uploaded the folder
instead of the files. The browser is looking for `cellresp.js` beside `index.html` and finding
`unit3-practice-test/cellresp.js` instead. Delete the folder from the repo and re-upload the
files individually.

## Adding or changing questions

Each section is one `.js` file. A question looks like this:

```js
{
  n: 11,                                  // unique within its own file
  topic: "Krebs cycle",                   // must match a key in REVIEW_SOURCES in tools.js
  stem: "Context sentence.<br><b>The actual question?</b>",
  opts: [
    ["A wrong choice", 0, "Why this one does not work."],
    ["The right choice", 1, "Correct. Why this one does."]
  ]
}
```

Add an object to the array and nothing else needs to change. Exactly one option carries the
`1`. The third element is the explanation and must never be blank. If you use a new `topic`,
add a matching entry to `REVIEW_SOURCES` at the top of `tools.js` or that question will fall
back to a generic "Your Unit 3 notes."

Three options is fine where a fourth would be filler. Do not pad to four.

## Teacher notes

- **Theme.** This is styled to your **Unit 3** deck, not Unit 1 or Unit 2: flat lavender
  `#DED6E6`, Abril Fatface for display headings, Ovo for titles, Nunito for body, with purple
  `#351C75`, green `#38761D` and coral `#E06666` as accents. The palette lives in the `:root`
  block of `index.html`. If a later unit changes theme again, this build will not match it.
- **Calvin cycle depth.** Kept at "ATP and NADPH are used to turn carbon dioxide into glucose",
  per your instruction. Rubisco, RuBP, 3-PGA, G3P and the three named Calvin stages are all
  absent, even though the HHMI Virtual Lab key covers them. Using "glucose" rather than "G3P"
  follows your Stations materials.
- **ATP yields.** Tested at the level your materials state: glycolysis nets 2 ATP (4 produced,
  2 invested), the Krebs cycle produces 2 directly, and the electron transport chain produces
  the most. No question asks for a single total figure, since your notes do not commit to one.
- **Labs.** The Homer-ostasis Lab has three questions, the Photosynthesis Stations and the
  Virtual Lab are drawn on throughout, and the plant homeostasis models carry their own
  section. **One thing to check:** the Effects of Exercise Lab item is written at content level
  (why breathing rate rises during exercise) rather than referencing the lab's own data,
  because the lab worksheet was not read when this was built. If you want a question tied to
  what students actually measured there, send me the worksheet and I will add it.
- **Root words.** Derived from the Unit 3 terms themselves, not from a vocabulary sheet of
  yours. Swap the `DECK_ROOTS` list in `tools.js` for your own list if you have one.
- **No figures.** This build is text only. The Unit 2 site had inline SVG diagrams; a
  chloroplast, a mitochondrion and a blank feedback loop would all suit this unit if you want
  them added.
- **No fabricated data.** The only numbers used are from your own materials: the Station 5
  temperature series, and the guard cell osmotic pressures of 3.14 MPa at 11 am and 1.32 MPa
  at midnight.
- **Verification.** The banks were checked mechanically (one credited option each, no blank
  explanations, every topic mapped to a review source) and the answer key was reviewed by two
  separate agents against a source document built from your materials. Six defects were found
  and fixed. The app was tested headless at 320px, 375px and desktop, and served from a repo
  subpath the way GitHub Pages serves it.

---

Created using Claude by Madison Webb, 2026.

Anthropic. (2026). *Claude* [large language model]. https://claude.ai
