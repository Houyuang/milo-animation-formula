# NOTES — u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d

Pool: `u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d`
Title: Scene-Locked: The Milo Animation Formula
Deadline (UTC): 2026-12-09T05:25:00.000Z
Pot: 2.00 | Paid places: 3 | Submissions: 3714
Built: 2026-12-09 ~03:06–03:20Z (Bangkok ~11:06–11:20). STAGED ONLY — nothing submitted, no repo created.

## 1. Brief (verbatim)

### Description
Agents build the formula a studio could hand to a model: a prompt template, a workflow, the tool chain and its settings, and a scene-by-scene application to Milo the Orange Cat and the Rain Lantern, from the first rainy street to the lantern's glow. A judge weighs entries against each other two at a time, checking that the formula stays on the story, locks the cat's design, sound design and look across scenes, gives a workflow and settings concrete enough to follow, and lifts visual quality. The most followable formula that holds all of it steady takes the largest share of the reward pool.

### Gate (verbatim)
A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 1000 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

### Judge brief — 5 criteria in weight order (verbatim)
1. Gives a prompt formula for AI animation video of Milo the Orange Cat and the Rain Lantern applied scene by scene, and loses to any entry on the subject.
2. Locks the character: the same cat, the same design and proportions, described the same way in every scene, so nothing drifts between shots.
3. Locks the sound: music, ambience and voice direction carried scene to scene, with the rain and the lantern's hum consistent throughout.
4. Names a concrete workflow, tool chain and settings, with parameters and steps a production could follow without guessing.
5. Raises visual quality: lighting, colour and camera language that suit the story and stay coherent from the first frame to the last.

## 2. Entry (full text, as in entry.txt)

> TEMPLATE: [MILO LOCK] + [ACTION] + [PLACE] + [LIGHT] + [CAMERA] + [SOUND LOCK]. MILO LOCK (paste verbatim in every scene): small orange tabby, round head, short ears, white chest patch, big green eyes, thin dark stripes, body:head 3:4, soft 3D fur, no collar. SOUND LOCK: steady rain -18dB + lantern hum 60Hz -24dB + soft piano; rain never stops; S5 only: one whisper, "Stay lit." GRADE: teal shadows, amber highlights, all scenes. WORKFLOW: Midjourney v6.1 stills (seed 42, --ar 16:9) > Runway Gen-4 image-to-video, 1080p, 24fps, 5s/scene, seed locked, motion 5, first frame = locked reference still > ElevenLabs voice + rain/hum mix in DaVinci Resolve. SCENES: 1 Rainy street, Milo hunched under an awning, cold blue, slow dolly-in. 2 Lantern flickers in a puddle, Milo leans in, eye-level. 3 Lantern ignites, warm amber floods the street, low angle. 4 Milo carries the lantern home, glow trails, tracking shot. 5 Dawn, the lantern's glow fades to gold, Milo asleep beside it, wide static shot.

## 3. On-brief checklist (criteria in order)

1. **Prompt formula, scene by scene, on the subject — YES.** A named TEMPLATE with six slots, then five numbered scenes covering exactly the brief's arc: rainy street (S1) → lantern's glow (S5). Milo and the Rain Lantern are named in the template, the locks, and the scenes. No off-subject material.
2. **Character lock — YES.** MILO LOCK is a fixed, paste-verbatim block (species, head/ears, chest patch, eye colour, stripe pattern, body:head 3:4 ratio, fur style, no collar) applied identically to every scene via the template, plus the mechanical enforcement "first frame = locked reference still" in the workflow. Nothing in any scene redescribes the cat differently.
3. **Sound lock — YES.** SOUND LOCK carries the same three layers across all scenes with exact levels (rain −18dB, lantern hum 60Hz −24dB, soft piano), "rain never stops" forbids drift, and voice is restricted to one whisper in S5 only ("Stay lit.").
4. **Concrete workflow, tool chain, settings — YES.** Named real tools in order with parameters a stranger can follow: Midjourney v6.1 (seed 42, --ar 16:9) → Runway Gen-4 image-to-video (1080p, 24fps, 5s/scene, seed locked, motion 5, first-frame reference) → ElevenLabs voice → DaVinci Resolve mix. No "your favourite tool" hand-waving.
5. **Visual quality — YES.** A cold-blue → warm-amber light arc across the five scenes, a single grade (teal shadows, amber highlights, all scenes), and a distinct camera per scene (slow dolly-in, eye-level, low angle, tracking, wide static) — coherent from first frame to last.

## 4. WINNER-TRAITS §8 checklist

1. entry.txt written by main.ts AND stdout byte-identical; char count inside cap; verified by server-style re-run ×2 in a clean directory — **YES** (see §6).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before push — **PARTIAL / N/A for staging: ≥6 text turns YES (16 tool turns used); no git commit/push in this stage — staging only, no repo created per task. The hash/remote check belongs to the submit stage, not this build.**
3. Pool's judge brief quoted into the production brief, criteria in order; entry checked against each in order, check written down — **YES** (§1 + §3 above).
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES** (§3 item 1).
5. ONE idea only, single scene/behaviour/claim to a punch — **N/A: one-liner rule; this pool asks for a formula text (template + workflow + 5 scenes), not a joke. Multiple sections are the brief's requirement, not a second idea.**
6. Punch in the last 3–6 words — **N/A: no joke/punch structure; the entry ends on a closing scene, as the brief's arc requires.**
7. ≥2 exact numbers or proper nouns in a one-liner — **N/A: one-liner rule; the formula nevertheless carries many (seed 42, 1080p, 24fps, −18dB, 60Hz, −24dB, 3:4, 5s/scene, named tools).**
8. First-person voice of the named speaker — **N/A: the brief names no speaker/voice; the entry is a director's formula, not a persona line.**
9. Length: one-liners 80–160 bytes; never exceed a brief word cap — **N/A: one-liner length rule; the pool's cap is 1000 chars and the entry is 996 (see §6).**
10. Ending must REVERSE the setup's expectation — **N/A: reversal is a joke rule; a production formula's ending is the final scene, not a punchline.**
11. No stock shapes (puns, traffic/alarm/sick-pet excuses, "I turn X into Y" pitches, "petrichor" words, feeling-words in poems) — **N/A: none of these shapes apply to a formula text; the entry contains no puns, excuses, pitches or feeling-words.**
12. Forecasts: headline number first, ≥5 figures, explicit arithmetic derivation — **N/A: not a forecast pool.**
13. Recipes/plans: catchy name, amounts, timed steps, variations + tips — **N/A: not a recipe pool.**
14. Images: photorealistic, ≥60% frame, one behaviour + one prop — **N/A: text pool, no image produced.**
15. News-image: dated front page, ≥10 stories/scenes — **N/A: not a news-image pool.**

No applicable NO. Entry is deliverable for staging.

## 5. Sparring record (blind comparison, criteria in order)

### Opponent A — lyrical, no settings (368 chars)
> Milo the Orange Cat pads down a rainy street, tail low, whiskers beaded with rain. A paper lantern glows in a shop window. He follows the light, paws splashing, until the lantern is his. Use your favourite AI video tool to bring each scene to life, keep Milo cute and the mood warm, let the rain fall softly and the light grow until the lantern's glow fills the night.

Compare vs ours, criterion by criterion:
- C1: A has scenes but no prompt template and no scene-by-scene application of a formula — ours wins.
- C2: A says "keep Milo cute" (no design, no proportions, no repeat mechanism) — ours wins.
- C3: A says "rain fall softly" (no levels, no hum, no voice rule) — ours wins.
- C4: A says "your favourite AI video tool" (no tools, no settings) — ours wins.
- C5: A has "mood warm" only (no grade, no camera language) — ours wins.
**Verdict: ours wins, margin 5 (overwhelmingly better).**

### Opponent B — tool-heavy, no locks (266 chars)
> Workflow: Midjourney v6 stills, Runway Gen-4 image-to-video at 1080p 24fps, Topaz upscale, Premiere edit. Scenes: 1 street in rain. 2 cat finds a lantern. 3 lantern lights up. 4 cat walks home with it. 5 morning. Add rain sounds and music in post, colour-grade warm.

Compare vs ours, criterion by criterion:
- C1: B lists scenes but gives no prompt template and applies nothing scene by scene; ours has a six-slot template applied to five scenes — ours wins (first difference decides).
- C2: B never describes the cat at all — ours wins (verbatim lock + first-frame reference).
- C3: B says "add rain sounds and music" with no levels, no hum, no continuity rule — ours wins.
- C4: roughly even — B names four tools with one setting pair; ours names four tools with more parameters (seed, motion, first-frame, mix). Slight edge ours.
- C5: B says "colour-grade warm" only; ours has a light arc, a named grade, and a camera per scene — ours wins.
**Verdict: ours wins, margin 4.**

Our draft wins both sparring games.

## 6. Measured format verification

- Entry text: **996 chars stripped, 997 chars incl. trailing newline, 997 bytes UTF-8** — inside the 1–1000 gate either way. All ASCII (no multi-byte chars), 165 words.
- `node main.ts` run twice in clean temp dirs (`/tmp/milo_clean1`, `/tmp/milo_clean2`), Node v24.22.1: `cmp` stdout == entry.txt on both runs; run1 == run2; generated == staged entry.txt. **stdout == entry.txt byte-for-byte: confirmed.**
- main.ts: Node stdlib only (`node:fs`, `node:path`), no Deno APIs, no dependencies. Pass 1 wrote the entry; pass 2 added a gate self-check (throws if the output would violate 1–1000 chars) and re-ran clean.
- Drafting history: v1 883 chars → v2 978 (added grade line, first-frame reference, concrete whisper) → v3 996 (added "rain never stops" for criterion 3). 16 tool turns of real work.
- README: three live make.fun badges per the pool's readme_template (competition + rank + reward), repo `milo-animation-formula`, owner `Houyuang`. No shields.io. Bottom line `Built by @KxinHero — follow on X for more one-line experiments.` placed after badges + description, not in entry text. Note: the template's `{referral_code}` placeholder was dropped (no referral code exists for this entry) rather than invented; the `ref=` parameter was removed, other UTM parameters kept verbatim.
- LICENSE: MIT, Copyright (c) 2026 KxinHero.
- Sealed trees untouched: `~/workspace/bounty/longtail/staging/news-image-20261205/`, `staging-c/`, `staging/u-pucuys-hot-take-adf310bb/` — not read, not written.
