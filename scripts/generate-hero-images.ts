import { writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { generateImage } from "ai";
import { gateway } from "@ai-sdk/gateway";

const MODEL = "bfl/flux-3-image";
const SIZE = "1536x1024" as const;

const PROMPTS = [
  {
    name: "evenement",
    prompt:
      "Cinematic wide shot of a solo trail runner in orange athletic gear sprinting along a rocky Mediterranean coastline at golden hour. Deep navy-blue sea below cliffs, warm orange sunset sky, visible motion blur on the runner. Atmospheric documentary photography, high contrast, muted earthy palette with glowing orange accents. Dark upper portion for white text overlay. Photorealistic, film grain, Arri Alexa cinema look, 3:2 landscape.",
  },
  {
    name: "activite",
    prompt:
      "Aerial drone shot of a lone kayaker paddling through a secluded turquoise sea cove at blue hour, dramatic cliffs on both sides, gentle water trail behind the kayak. Deep navy sky transitioning to pale indigo, no clouds. Instagram travel aesthetic, moody and vast. Ample empty sky area at top for white title overlay. Photorealistic, color graded with navy and blue tones, 3:2 landscape.",
  },
  {
    name: "hebergement",
    prompt:
      "Cozy traditional stone mountain refuge at dusk, warm amber interior light glowing from windows, lone figure standing outside looking at emerging stars. Deep navy night sky with first stars, snow on distant peaks. Candlelit warm orange glow contrasting with cool navy exterior. Invitation to retreat and rest. Upper third dark for text. Cinematic travel photography, soft focus, emotional atmosphere, 3:2 landscape.",
  },
] as const;

async function main() {
  if (!process.env.AI_GATEWAY_API_KEY) {
    throw new Error(
      "AI_GATEWAY_API_KEY manquant. Ajoute-le dans .env.local — voir .env.example"
    );
  }

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, "-")
    .slice(0, 19);
  const outDir = join(process.cwd(), "public", "hero", "_drafts", timestamp);
  await mkdir(outDir, { recursive: true });

  console.log(`→ Modèle : ${MODEL}`);
  console.log(`→ Taille : ${SIZE}`);
  console.log(`→ Sortie : ${outDir}\n`);

  for (const { name, prompt } of PROMPTS) {
    console.log(`⏳  ${name}…`);
    const start = Date.now();
    const { image } = await generateImage({
      model: gateway.imageModel(MODEL),
      prompt,
      size: SIZE,
    });
    const file = join(outDir, `${name}.png`);
    await writeFile(file, image.uint8Array);
    const secs = ((Date.now() - start) / 1000).toFixed(1);
    console.log(`✅  ${name} → ${file}  (${secs}s)\n`);
  }

  console.log(`✨  Terminé. Ouvre le dossier :`);
  console.log(`    ${outDir}\n`);
  console.log(`Si tu veux relancer (nouvelles variantes) :`);
  console.log(`    npm run gen:hero`);
}

main().catch((e) => {
  console.error("\n❌", e.message || e);
  process.exit(1);
});
