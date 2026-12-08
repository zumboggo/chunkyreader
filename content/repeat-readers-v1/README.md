# Little Words, Big Giggles — 2026-12-08

Three regular illustrated storybooks, explicitly not Story 2 episodes. Ten pages each, two lines and one picture per page. Created with built-in imagegen as three separate two-column/five-row sheets, then cut with Sharp into thirty WebP page assets. Original family characters and text use the requested repeated early-reader pattern and final visual joke. No video, branching choices or quizzes.

- In the Box: 78 words. Seven repetitions of “Put in the … / In it goes.” The final extra occupant is Cat.
- A Bed for Cat: 104 words. Eight repetitions of “Cat can nap … / But Cat will not nap.” Dad becomes the chosen bed.
- Wash, Wash!: 65 words. Eight repetitions of “Wash the … / Rub, rub, rub!” A muddy dog makes the children need a wash.

All page-text words are at most five letters, with natural one- and two-letter function words retained. Digraphs, vowel teams and a few familiar irregular words remain; these are highly repetitive beginner books, not a strict CVC-only phonics sequence. The book shelf explicitly classifies this reading level as Easy regardless of its ten-page length.

## Assets and regeneration

`box-sheet.webp`, `cat-sheet.webp` and `wash-sheet.webp` preserve the complete imagegen sheets at quality 95. The normalized prompt set, ordered scenes and page text are in `story-plan.json`. Imagegen outputs were visually reviewed for exactly ten panels, correct object sequence, consistent sisters, and an unspoiled final reveal. Each panel is cropped six pixels inside its equal grid cell, removing gutters, without stretching or adding generated material.

Final page art: `public/stories/anne/images/repeat-readers-v1/`.
Narration: `public/stories/anne/audio/repeat-readers-v1/`.
Catalogue: `public/stories/anne-stories.json`.

`scripts/stories/build-repeat-readers.mjs` is the initial authoring builder; it refuses existing story IDs. Do not rerun it to revise a released story. Keep IDs, page order and saved progress stable; use a new version for material story changes. The original imagegen PNGs are retained in the user's generated_images directory; the complete reusable sheets are also stored here in the repository.

Narration uses free Microsoft Edge Jenny, edge-tts 7.3.1, rate -8%, one MP3 per pair of lines. Matching exact SSML, provider/text metadata and word boundaries are saved beside every clip. All lines are a single narrator, with no separate quoted character dialogue. Generate from `.migration/repeat-reader-audio.json` using `scripts/adventures/record-family-edge.py` in an isolated environment. Never silently substitute a paid service. Public media is included automatically in the existing offline build manifest.

## Verification

The story verifier checks ten ordered pages, two lines per page, the five-letter maximum and local image/audio/SSML/metadata availability. Existing stories retain the previous checks. Browser review covered Easy shelf placement, every page of In the Box and its end reveal at a 390×844 viewport. All thirty crops were generated from the reviewed sheets; spot checks covered narrow framing and each twist. Further release results are recorded in the delivery message.

Release validation: full `npm run verify:decks` (including the story verifier) and `GITHUB_PAGES=true npm run build` pass. Lint has zero errors and the existing App.tsx hook warning. All prior catalogue entries are deep-equal to the previous release. The generated offline manifest includes all thirty pictures and all thirty MP3s. All narration metadata matches the exact page text and approved Jenny voice. Browser review also advanced through all pages of A Bed for Cat and Wash, Wash! and inspected their illustrated endings on desktop. Physical-device playback and a complete offline download were not manually tested.
