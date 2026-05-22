import { createFalClient } from "@fal-ai/client";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = join(__dirname, "../public/images");

const FAL_KEY = process.env.FAL_KEY;
if (!FAL_KEY) {
  console.error("Missing FAL_KEY in environment. Create .env.local with FAL_KEY=your_key");
  process.exit(1);
}

const fal = createFalClient({ credentials: FAL_KEY });

async function downloadImage(url, filepath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download image: ${res.statusText}`);
  const buffer = await res.arrayBuffer();
  writeFileSync(filepath, Buffer.from(buffer));
}

async function generateImage() {
  console.log("Step 1/2 — Generating Pixar vet image (nano-banana-2)...");
  const result = await fal.subscribe("fal-ai/nano-banana-2", {
    input: {
      prompt:
        "A cheerful young female veterinarian wearing a white medical coat, Pixar 3D animation style, she is kneeling down and hugging a cute golden retriever puppy on her left and a fluffy orange kitten on her right, all three have big expressive Pixar eyes and warm happy smiles, vibrant colors, clean plain white background, studio lighting, ultra detailed high quality 3D render, full body shot",
      num_images: 1,
      aspect_ratio: "3:4",
      output_format: "png",
      resolution: "1K",
    },
    logs: true,
    onQueueUpdate(update) {
      if (update.status === "IN_QUEUE") {
        process.stdout.write(`\r  Queue position: ${update.position ?? "?"}  `);
      } else if (update.status === "IN_PROGRESS") {
        process.stdout.write(`\r  Generating...                              `);
      }
    },
  });

  const imageUrl = result.data?.images?.[0]?.url;
  if (!imageUrl) throw new Error("No image URL returned from nano-banana-2");
  console.log("\n  Image generated.");
  return imageUrl;
}

async function removeBackground(imageUrl) {
  console.log("Step 2/2 — Removing background (Bria RMBG 2.0)...");
  const result = await fal.subscribe("fal-ai/bria/background/remove", {
    input: { image_url: imageUrl },
    logs: true,
    onQueueUpdate(update) {
      if (update.status === "IN_PROGRESS") {
        process.stdout.write(`\r  Removing background...                     `);
      }
    },
  });

  const outputUrl = result.data?.image?.url;
  if (!outputUrl) throw new Error("No image URL returned from Bria RMBG");
  console.log("\n  Background removed.");
  return outputUrl;
}

console.log("Generating transparent-background Pixar vet image...\n");

try {
  const rawUrl = await generateImage();
  const transparentUrl = await removeBackground(rawUrl);

  const filepath = join(outputDir, "vet-hero.png");
  await downloadImage(transparentUrl, filepath);

  const { statSync } = await import("fs");
  const kb = Math.round(statSync(filepath).size / 1024);
  console.log(`\nSaved to public/images/vet-hero.png (${kb} KB)`);
  console.log("Run `npm run dev` to see it in your landing page.");
} catch (err) {
  console.error("\nError:", err.message);
  process.exit(1);
}
