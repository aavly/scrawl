# Open design questions

Add questions here instead of guessing a look. The design chat resolves them and DESIGN.md gets updated.

Resolved in v2.1:
- Email magic link: yes.
- Web guests playing ranked: no (account required on web).
- Theme: Butter is always the default; OS setting ignored; Settings > Appearance toggles Night (DESIGN.md §3.5).
- Small phones: compact board layout + one tile formula (§4.1b); bounded found-words row (§4.6); five-digit scores (§4.2).
- Pip covers Bronze only; no weekly reset in release 1.

Resolved earlier: time bar removed, tutorial ending, full tier ladder, missing states, Android back/sign-in.

Decided by the user since v2.1 (2026-11-02), for DESIGN.md to catch up on:
- House-player matches count for rating, with a capped bonus for the points margin. House players get a hidden fixed rating for the maths, never shown. No screen changes expected (see docs/PRODUCT.md "Rating").
- Optional extras are skipped for now: the "Beaten 3 of 5" strip, the "MORE SOON" locked avatars and the leaderboard footer. Remove them from release 1; revisit later.

Still open:
- Final name and trademark check for "Scrawl" (working name).

Built differently from the mockup (engineering, 2026-11-02):
- **Tier chip division dots.** §4.9 says one dot means II and two mean I, but in `Spec-Tiers.png` the dots are ink on an ink glyph, so they're invisible. The app draws them in the chip's fill colour so they show, as the mockup code already does for Diamond. No change needed unless the design chat prefers another treatment.

- **Board screen, where the PNGs and DESIGN.md disagree** (engineering, 2026-11-02). The board was built to DESIGN.md. Which is intended?
  - Valid word bar: the PNG fills it Mint with an Ink check disc; §4.5 says card fill with a Mint check circle.
  - Valid chain: the PNG draws it Butter; §4.1 says Paper (white).
  - Invalid tiles: the PNG uses #E9E4D0 / #CFC8AE stripes with grey letters; §4.1 says white / #D3D3E0 stripes with Ink letters.
  - Invalid ✕: the PNG draws a Bubblegum ✕ on Ink; §4.5 says a white ✕.
  - Score card corners: the PNG uses 22px radius; §3.3 says 16.
  - Word-tier labels (NICE!, GREAT!, AMAZING!, LEGENDARY!): §4.5 calls for a starburst label but no PNG shows one. Engineering drew a simple Butter starburst at the top left of the word bar. It needs a design.
- **Engineering choices where the design is silent:**
  - Tracing one or two letters and letting go does nothing: no "not a word" feedback, since a short trace is usually an accidental touch.
  - Sliding back onto the previous tile undoes the last letter.

- **Theme (user, 2026-11-03 and 2026-11-24).** Appearance keeps the v2.1 design: Butter and Night only, no third option. The one change from v2.1: before a player picks, the app starts in whichever matches the phone's light or dark mode, rather than always Butter.

- **More player avatars, including animals (user, 2026-11-24).** Expand the player set with more characters, including animals, in a playful Overcooked-inspired style (inspired by, never copying, Overcooked's characters). This conflicts with v2.0's rule that players are people so they never read as house players. Needs a new way to keep the two families apart (see the design prompt).

- **Mild-word reactions (user, 2026-11-03).** A valid mild word (ASS, DAMN …) shows a random cheeky exclamation ("CHEEKY!", "NAUGHTY!", "HEY, WATCH IT!") in place of the word-tier label. Engineering reused the starburst sticker in Bubblegum. It needs a design: the sticker look, and whether it gets its own sound and animation.

- **Step 4 choices where the design is silent (engineering, 2026-11-03):**
  - **Finding search time:** shortened to 3 s in Stage 1, then the house player steps up. With no server there are no humans to find. Stage 2 restores the ~10 s search.
  - **Practice entry:** Practice goes through Reveal with the headline "PRACTICE MATCH" and a practice note, reusing the house-player Reveal layout.
  - **Practice results:** the Results screen without the rating card, plus the caption "PRACTICE NEVER CHANGES YOUR RATING".
  - **Results headlines:** a loss says "SO CLOSE" whoever the opponent is, and a tie says "DEAD HEAT!". The tutorial loss says "GOOD TRY!" on Butter.
  - **Report flag:** hidden on Results against house players, since there's nobody to report.
  - **Best words you missed:** familiar words first, so suggestions teach rather than show obscure ENABLE words.

- **User feedback on the tutorial and word list (2026-11-03), for DESIGN.md to catch up on:**
  - **Tutorial in two parts.** Part 1: learn alone, no score cards or timer. Pip coaches four steps in a speech bubble: ONE ("Start on the O. Slide down to N, then left to E."), TIDE ("Diagonals count too. Trace TIDE."), STRIDE ("Longer words score way more. Trace STRIDE."), then any word ("Your turn. Find any word."), then "Nice! Now play me." with a Play Pip button. Part 2: Reveal ("YOUR FIRST MATCH") and a normal round against a gentle Pip, then Tutorial results. The Tutorial mockup's single-screen version is replaced.
  - **Coach bubble.** It must look clearly different from the score cards. Engineering drew a cream speech bubble with a tail pointing at Pip and no hard shadow. It needs a design.
  - **Found words wrap** inside the spare space above the board instead of one scrolling row (§4.6), so players can see their progress. Newest first, count at the top right, fade at the bottom; the board still never moves.
  - **No Cast page.** Remove `Cast` and the "MEET THE HOUSE PLAYERS ›" link on Practice.
  - **Copy:** all in-game text should be short. Several mockup lines were cut down, for example the Finding and Reveal house-player sentences.

- **User feedback on the round and Results (2026-11-11), for DESIGN.md to catch up on:**
  - **Opponent's words during the round:** blank badges in the opponent's colour (Bubblegum), right-aligned under a "BOLT · 8" label, beside your words under "YOU · 23". Replaces §4.6's single list. Engineering's badges are uniform 30px pills, so they don't hint at word length.
  - **Results order:** rating card first, then one card with both scores and both word lists side by side, one word per line with points, unique words on a Butter row with ★. Headers are just "12 WORDS". Replaces the separate scoreboard and the "first 8 words + n" chip card in §5.7.
  - **Tutorial results:** the "LONGER WORDS SCORE WAY MORE" table is removed. The solo tutorial teaches it with a STRIDE step instead (4 steps now: ONE, TIDE, STRIDE, any word).

- **Step 5 choices where the design is silent or Stage 2 is needed (engineering, 2026-11-21):**
  - **Leaving a round on iPhone:** no mockup shows the ✕ that opens the forfeit dialog. Provisionally a 28px ✕ circle above the timer. Android's back button opens the same dialog. Please place it.
  - **After forfeiting:** a ranked forfeit records a loss, goes Home and shows a toast ("You left the match", "−12 rating"). Practice and tutorial leave without recording. The dialog's second button says "Leave" outside ranked.
  - **Hidden until sign-in exists (Stage 2):** the Profile "Keep your progress" card, the Settings Sign in button, Welcome's "I already have an account" link, and Tap-to-spell.
  - **Delete progress** asks first: "Delete progress?" with Keep it / Delete.
  - **Leaderboard:** sample players until the server exists, with your real rating pinned, rank shown as "#—", and the caption "SAMPLE PLAYERS · LIVE RANKINGS COME WITH ONLINE PLAY".
  - **Ranks intro shortened** to "Every 100 points is a step. House players meet you at your level."
  - **Update required** copy shortened to "Update to keep playing ranked."

- **Reveal sequence (user, 2026-11-26).** Players animate in first: the headline slams in, your card slides from the left (0.3 s), the opponent's from the right (0.65 s), VS pops (1 s), the note rises (1.25 s). The countdown appears at 3.8 s and counts 3-2-1, each number popping in. With reduce motion everything fades in on the same schedule. Please confirm or refine the motion.

Small fix for next time:
- §4.1b's table says a 360×592 Android phone gets 64px tiles, but the formula gives 72 (min(336, 520 − 160) = 336). Engineering follows the formula.
