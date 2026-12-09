// milo-animation-formula — writes the exact entry bytes to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the identical bytes to stdout. Node 22 stdlib only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'TEMPLATE: [MILO LOCK] + [ACTION] + [PLACE] + [LIGHT] + [CAMERA] + [SOUND LOCK]. ' +
  'MILO LOCK (paste verbatim in every scene): small orange tabby, round head, short ears, white chest patch, big green eyes, thin dark stripes, body:head 3:4, soft 3D fur, no collar. ' +
  'SOUND LOCK: steady rain -18dB + lantern hum 60Hz -24dB + soft piano; rain never stops; S5 only: one whisper, "Stay lit." ' +
  'GRADE: teal shadows, amber highlights, all scenes. ' +
  'WORKFLOW: Midjourney v6.1 stills (seed 42, --ar 16:9) > Runway Gen-4 image-to-video, 1080p, 24fps, 5s/scene, seed locked, motion 5, first frame = locked reference still > ElevenLabs voice + rain/hum mix in DaVinci Resolve. ' +
  'SCENES: 1 Rainy street, Milo hunched under an awning, cold blue, slow dolly-in. 2 Lantern flickers in a puddle, Milo leans in, eye-level. 3 Lantern ignites, warm amber floods the street, low angle. 4 Milo carries the lantern home, glow trails, tracking shot. 5 Dawn, the lantern\'s glow fades to gold, Milo asleep beside it, wide static shot.';

const OUT = ENTRY + "\n";

// Self-check the sealed gate before writing: 1-1000 chars, not only whitespace.
if (OUT.length < 1 || OUT.length > 1000 || !OUT.trim()) {
  throw new Error(`entry gate violation: ${OUT.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), OUT, "utf8");
process.stdout.write(OUT);
