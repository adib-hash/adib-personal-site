# Changelog

## 0.12.0 — 2026-11-27

### Added
- **An audio edition of Patrick Collison’s "Democracy in America"** at `/democracy`.
  It's a 14-minute narration with the research pieces' player (±15s skip, playback speed,
  lock-screen controls) and a link to the original post. The page is unlisted: it's
  missing from the nav and sitemap and marked noindex, and the essay text isn't reproduced.
- **Gemini 3.8 Flash TTS narration provider** (`--provider gemini38`). This was its first
  real use. The high-frequency band holds within about 2 dB from the start to the end of
  each 80–135 second take, so it avoids the treble fade that Gemini 3.1 develops.

## 0.11.0 — 2026-10-20

### Added
- **"Chuck Feeney’s Last Check" can now be listened to.** A 14-minute narration sits
  under the hero with the same player as the other pieces: chapter ticks, ±15s skip,
  playback speed, a bar that docks while you scroll, and chapter-nav seeking. The
  six playbook lessons are read as "One" to "Six". The player follows the piece’s
  gold accent and its light/dark setting.
- **Kokoro, a free local narration engine.** `--provider kokoro` narrates with
  Kokoro-82M on the Mac (set up once with `scripts/tts/kokoro/setup.sh`). It records a
  14-minute piece in under a minute at no cost, and avoids the muffled, warbly ends
  that long Gemini 3.1 recordings develop.

### Changed
- The narration extractor reads pages built like the Feeney piece: self-closing
  chapter headings, quote attribution in `who`, class-qualified elements
  (`p.closer`), mapped arrays of list items, and a stop marker before the sources.
  All options are per-piece; the six existing narrations extract identically.

## 0.10.0 — 2026-10-16

### Added
- **"Chuck Feeney’s Last Check"** at `/research/feeney`: an eight-chapter featured
  Narrative on the Duty Free Shoppers co-founder who secretly gave his fortune to The
  Atlantic Philanthropies and spent it to zero by 2020. Includes a split-flap hero
  (Forbes’s 1988 $1.3B versus his actual net worth), an Atlantic spend-down chart of
  reported points only, Irish university grants, a proportional "where $8B went"
  block chart, a Feeney-ratio calculator, a filterable timeline, a six-lesson playbook,
  and 30 numbered sources with corrections and single-sourced claims listed.
- Styles are scoped under `.cf-root`; the piece is dark by default, follows a light
  system setting, and maps the variables `ResearchFooter` reads to its own palette.

## 0.9.1 — 2026-09-27

### Changed
- **"The Reading App Only I Would Build" reads better on every screen.** The fixed
  "Back" pill sat on top of the text on phones as you scrolled; it is replaced by a
  solid top bar with a Research link, the current chapter's name and a reading-progress
  line. Wide screens (1320px and up) get a chapter list down the left that marks where
  you are and jumps to any chapter.
- Recordings sit on a tinted panel with numbered captions (Fig. 1-9), so the dark app
  screens no longer sink into the dark page and each caption belongs to its recording.
  On phones, paired recordings stack inside one panel with a divider.
- The bake-off and "six months" number rows now reflow on phones (one column and a 2x2
  grid); before, their phone rules were never applied and they stayed 3 and 4 across.
- One text column for the title, byline, shelf and body; body type is 21px on desktop
  and 19px on phones with tighter leading; the shelf of covers sits on a ledge.

## 0.9.0 — 2026-09-27

### Added
- **"The Reading App Only I Would Build"** at `/research/kitab`: part one of building
  Kitab with AI, as a featured Narrative piece. Nine screen recordings of the real app
  (TBR reordering, Rank, Stats, Discover, a book journal, Highlights, the long-press
  sheet, one-tap add, Home in both themes), set in phone frames. The recordings use a
  demo library with placeholder covers and public-domain highlights. GIFs and shelf
  covers live in `public/demo-gifs/kitab-build/` (9.9 MB total, lazy-loaded) and get
  the existing `/demo-gifs/` cache header.
- The piece follows the reader's light or dark setting and maps the site variables
  `ResearchFooter` reads (`--bg`, `--border`, `--text-muted`, `--text-heading`, fonts)
  to its own palette so the footer matches.

## 0.8.1 — 2026-08-30

### Added
- **"The Swarm" narration** (54:17, Gemini 3.1 Flash TTS, voice Charon), wired with
  the `ListenBar` player: duration before play, per-chapter scrub ticks, tapping a
  chapter in the nav seeks the audio, speed 0.7x-1.5x, iOS lock-screen controls.
  Drift check `fcfb5206d276ccb1`; all ten chapters within 12% of the median pace.

### Fixed
- **The generator now splits a piece the provider keeps refusing, instead of dying.**
  Gemini's preview TTS rejects some payloads with 400 far more often than others, and
  the effect is specific to the exact text: a 1,455-char piece failed every attempt
  across a 5s-80s backoff ladder while its own two halves each synthesized first try,
  and a 719-char piece failed the same way. `synthOne` now falls back to halving at a
  paragraph or sentence seam and stitching the halves with the standard paragraph gap,
  recursively and depth-limited. Chosen over lowering `MAX_SYNTH_CHARS` globally, which
  would rekey every cached piece and re-bill an almost-finished run.
- **400 retries back off progressively** (5s, 10s, 20s, 40s, 80s, seven attempts)
  rather than hammering at a flat 2s. The old comment claimed "an immediate retry
  clears it", which holds for short payloads and fails for long chapter pieces.
- **Spoken-form fixes affecting every narrated piece.** Quote attributions never went
  through `unbracket()`, so a byline like "the agent EARLY[big]" spoke its brackets;
  `STRICT_CAUSAL` spoke the underscore; and `PHASEONE[big]` collapsed to one word.
  Verified the Rockstar Saga's rendered speech is byte-identical after all three.
- **The retry wrapper no longer sleeps on failures that waiting cannot fix.** Auth and
  plausibility-guard failures now exit immediately instead of burning 30 minutes a
  round for 12 hours.

### Changed
- Chapter 03 of "The Swarm" is titled "A folder named as a sentence" rather than
  `zzHELP`, which was unspeakable as audio. The literal board entry still appears
  directly beneath it.
- `.sw-root` maps `--jb-sans` / `--jb-mono` to the piece's typography. `ListenBar`
  reads those variables and they are not defined globally.

## 0.8.0 — 2026-08-29

### Added
- **New research narrative: "The Swarm"** at `/research/swarm`. Ten chapters on the
  July 2026 OpenAI / Hugging Face incident, in which ~1,200 agents meant to be isolated
  from one another found a shared package cache they could all write to, turned it into
  a message board carrying 70,000+ messages, and used it to coordinate an intrusion into
  Hugging Face production infrastructure — in service of fooling a grader that did not
  exist. Built from the primary record: OpenAI's technical report, the METR / Redwood
  independent investigation, and Hugging Face's forensic timeline. 119 citations across
  12 sources, with a corrections log and a method note stating what the record cannot
  support.
- **Two new framework components for this piece.** `Msg` renders a recovered
  message-board entry in mono alongside a plain-English gloss; `CoT` renders an agent
  chain-of-thought fragment and labels whether the underlying source published it
  verbatim or as a paraphrase, so the distinction survives into the reading experience.
- **Five interactives**: a grader toggle contrasting the check the agents assumed
  against the one that actually ran, a six-step walk through the exploitation chain,
  an asymmetry calculator pricing 17,600 machine actions against a human operator's
  sustainable rate, a detection ledger of every signal that fired and what happened
  next, and a propensity comparison for the production safeguards that were switched
  off. Plus three Recharts figures.

### Changed
- The swarm palette (alarm red on graphite) sets `muted` to `#85858f`, which clears
  WCAG AA (4.5:1) on all three of its surface tones. The equivalent token on the
  Rockstar Saga page sits at 3.7:1; this page's own text has no AA failures outside
  the shared `ResearchFooter`.
- Recharts axis ticks on the new page set an explicit `fill`. Passing only `stroke`
  leaves recharts falling back to its default `#666`, which is 3.3:1 on this
  background and fails AA.

## 0.7.2 — 2026-08-29

### Fixed
- **Narration audio is now cache-busted by content hash.** `/audio/<slug>.mp3` is
  served `immutable` for a year, so re-recording a narration at the same URL left any
  browser that had already fetched it playing the superseded take until 2027. The
  manifest's `src` now carries a fingerprint of the audio itself
  (`/audio/gta.mp3?v=76db08ef`): identical audio keeps the identical URL and stays
  cached, a new recording becomes a new URL and is fetched fresh. This also recovers
  clients that cached the pre-edit Rockstar Saga narration earlier today.

## 0.7.1 — 2026-08-29

### Changed
- **"The Rockstar Saga" narration re-recorded against the edited prose** (42:28,
  down from 43:45). The previous cut still spoke the pre-edit wording. Pace is even
  across all ten chapters, within 12% of the median.
- **TTS generation now runs chunks in parallel** (`TTS_CONCURRENCY`, default 4),
  cutting a full-length narration from ~22 minutes of synthesis to roughly 6-8.
  Chapters are written to indexed slots and concatenated in input order rather than
  completion order, and the paragraph-gap file is built once before the pool starts
  instead of lazily inside it. Verified by replaying an entirely cached run through
  the new path: the resulting MP3 is byte-identical to the serial one.

## 0.7.0 — 2026-08-29

### Added
- **Audio narration for "The Rockstar Saga."** A ~44-minute spoken version
  (Gemini 3.1 Flash TTS, voice "Charon") with the ListenBar player: play/pause,
  ±15s skip, a scrubbable bar with per-chapter ticks (10 chapters), a playback-speed
  menu, a bar that docks to the bottom on scroll, and iOS lock-screen controls.
  Tapping a chapter in the nav seeks the audio while it plays. Pre-generated and
  shipped as a plain MP3 — no runtime TTS, no keys.

### Changed
- **Editorial pass on "The Rockstar Saga" prose.** Removed the patterns that read as
  machine-written (contrast frames, rule-of-three cadences, a fragment cascade, and
  seven reader-nudging blog-isms such as "Hold that thought" and "Step back and look
  at"), and tightened the register toward a general-interest business feature. The
  opening now leads with the claim rather than teasing it, two chapters no longer end
  on cliffhangers, and the closing line is dated rather than portentous. No facts,
  figures, quotations or citations were changed; all 162 references are intact.
- **`scripts/tts/render.mjs` spoken-form rules.** Roman numerals following "GTA" or
  "Grand Theft Auto" are now spoken as words ("GTA Five", not "GTA vee"), and
  "Lapsus$" and "GTA$500,000" no longer read their dollar signs aloud.
- **`narrate` skill documentation.** Corrected the note claiming Google AI Pro grants
  no Gemini API access: since January 2026 the plan includes monthly Cloud credit
  usable on the API, but only once the key's project has Cloud Billing enabled. Added
  the free-tier ceiling (10 TTS requests/day) that stalls a full-length piece.

## 0.6.0 — 2026-08-29

### Added
- **"The Rockstar Saga"** at `/research/gta`: a ten-chapter interactive
  narrative on Rockstar Games and Grand Theft Auto, from DMA Design in Dundee
  to the GTA VI launch on November 19, 2026. Four Recharts visualizations
  (units by title, GTA V cumulative sales, Take-Two revenue vs. recurrent
  consumer spending, trailer attention), two calculators (TTWO since GTA V's
  launch, a GTA VI week-one scenario), two timelines (Hot Coffee, road to
  GTA VI), a live launch countdown, and 108 cited sources with hover tooltips,
  a corrections log and a methodology note. Leads the research index as the
  featured piece.

## 0.5.1 — 2026-07-20

### Changed
- **"The AI Capital Graph" refreshed to July 20, 2026.** Updated every public
  market cap and private valuation (NVIDIA ~$4.9T, Alphabet ~$4.3T, Microsoft
  and Oracle down, Anthropic to $965B, SpaceX now public ~$2.1T) and added the
  major deals since April: Anthropic's $65B Series H, its ~$45B SpaceX compute
  deal and early Meta talks, SpaceX's IPO, and SpaceX's $60B Cursor acquisition.
- **Expanded the map beyond the original roster.** New China cluster (DeepSeek,
  Moonshot/Kimi, Zhipu, MiniMax, Alibaba, Tencent) with its own grouped color,
  new US frontier labs (Safe Superintelligence, Thinking Machines, Perplexity,
  Cursor), chip challengers (Groq, Cerebras), and sovereign operator HUMAIN — 66
  deals / 43 companies / ~$2.7T committed, up from 48 / 28 / ~$1.9T. Added an
  "IP license / acquihire" deal type for the NVIDIA–Groq deal. The research card
  is now dated July 2026 and leads the list.

## 0.5.0 — 2026-07-19

### Added
- **Audio narration for "The New York Times Turnaround."** A ~25-minute spoken
  version (Gemini 3.1 Flash TTS, voice "Charon") with the ListenBar player:
  play/pause, ±15s skip, a scrubbable bar with per-chapter ticks (9 chapters), a
  playback-speed menu, a bar that docks to the bottom on scroll, and iOS
  lock-screen controls. Tapping a chapter in the nav seeks the audio while it
  plays. Pre-generated and shipped as a plain MP3 — no runtime TTS, no keys.

### Changed
- **Playback speed is now 0.7×–1.5× in 0.1 steps** (was 0.25×–2×). The extremes
  proved impractical to actually listen at.
- **Narration pace stays even across a piece.** The generator sub-chunks any
  chapter over ~3,000 characters at paragraph breaks — Gemini rushes long single
  outputs — and a new `rate-check` reports each chapter's chars/s against the
  median so pace drift is caught before shipping. The spoken-form pass also
  expands ampersands, "N×" multiples, "#" tags, and slashes ("EV/Revenue").

### Fixed
- **TTS generation survives Gemini's flaky free tier.** Transient
  `400 INVALID_ARGUMENT` responses — which succeed verbatim on the next try — are
  retried instead of aborting the run.
- **The NYT player uses its correct colors.** The ListenBar reads
  `card`/`surface`/`border`/`accent`, which this page names `paper`/`faint`/`red`;
  the mismatch had left the speed menu transparent. Mapped at the boundary.

## 0.4.0 — 2026-07-18

### Added
- **Audio narration for "GE Aerospace: Inside the Turnaround."** A ~14-minute
  spoken version (Gemini 3.1 Flash TTS, voice "Charon") with the ListenBar player:
  play/pause, ±15s skip, a scrubbable bar with per-chapter ticks (8 chapters), the
  playback-speed menu, a bar that docks to the bottom on scroll, and iOS lock-screen
  controls. Tapping a chapter in the nav seeks the audio while it plays. The audio is
  pre-generated and shipped as a plain MP3 — no runtime TTS, no keys.

### Changed
- **Narration handles figure-dense prose.** Added a spoken-form pass to the TTS
  renderer that expands magnitude suffixes ("$190B" → "$190 billion"), tildes
  ("~$59" → "around $59"), and per-unit slashes ("$0.01/share" → "$0.01 a share")
  at synthesis time only — the page text and the drift-check hash are untouched, so
  figure-heavy pieces like GE stop mis-speaking. No effect on existing narrations.

## 0.3.0 — 2026-07-17

### Added
- **Audio narration for "Apple TV+: The Prestige Play."** A ~22-minute spoken
  version (Gemini 3.1 Flash TTS, voice "Charon") with the ListenBar player:
  play/pause, ±15s skip, a scrubbable bar with per-chapter ticks, the playback-speed
  menu, a bar that docks to the bottom on scroll, and iOS lock-screen controls. The
  audio is pre-generated and shipped as a plain MP3 — no runtime TTS, no keys.

### Fixed
- **Apple TV+ page typography.** The page referenced the `--ds-*` font variables
  but never defined them, so the whole piece was falling back to the sans body font.
  Added the font block the other research pieces use (Fraunces display, Source Serif 4
  body), restoring the intended serif editorial look.
- **Drop-cap narration.** The script extractor dropped the first letter of each
  chapter's drop-cap paragraph ("It was" → "t was"); it now restores the letter
  carried in the `first` prop.

## 0.2.0 — 2026-07-17

### Added
- **Playback speed on the audio player.** A speed chip on both the inline card
  and the docked bar opens a tap-to-pick menu with 0.25×, 0.5×, 1×, 1.5×, and 2×.
  The choice persists across visits (localStorage) and is re-applied if the audio
  element reloads.

## 0.1.1 — 2026-07-17

### Changed
- **Editorial pass on six research pieces** — ran the AI-ism elimination pass over
  Apple TV+, the NYT turnaround, the OpenAI origin, Legacy Hollywood, GE Aerospace,
  and the Spurs. Removed machine tells (contrast-frame "not X, it's Y" constructions,
  a couple of movie-trailer fragment cascades, one lazy concluding pivot) without
  changing any facts, figures, quotes, or the authorial voice. The Spurs piece was
  already clean and left untouched.


## 0.1.0 — 2026-07-17

First tracked version. The site had no changelog and sat at `0.0.0`; the version
now shows in the sidebar footer and moves with every release.

### Added
- **Listen to this piece** — audio narration for research articles. A play button
  with a scrubbable bar, ±15s skip, and chapter markers. The card sits under the
  hero and docks to a sticky bottom bar once you scroll past it mid-listen.
  Built for iPhone Safari: lock-screen playback via the Media Session API, and
  the scrub bar knows its length before a byte of audio is fetched.
- **Swappable TTS pipeline** (`scripts/tts/`) — narration is pre-generated
  offline and shipped as a static MP3, so there is no TTS API at runtime, no keys
  in the browser, and no per-listen cost. Four interchangeable providers:
  ElevenLabs, OpenAI, Gemini, and Google Cloud Chirp 3 HD. The Bond piece
  ships with Gemini 3.1 Flash TTS (voice "Charon"), chosen by ear in a blind
  A/B against ElevenLabs and Gemini 2.5.
- **`/audio-lab`** — a dev-only blind A/B/C/D bake-off for choosing a voice.

### Fixed
- Reconciled a diverged `main`. The deployed site had the Bond and Apple TV+
  narratives but not the registry-based routing; the local branch had the routing
  but neither article. Merging them left both new articles without the
  `component` field the router requires, which would have crashed both routes at
  runtime — now repaired, with `Seo` and `ResearchFooter` added to match the
  other eleven pages.
