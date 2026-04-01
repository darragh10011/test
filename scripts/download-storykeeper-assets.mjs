import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const manifest = {
  heroBookInHand: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/11/2E0A6687-scaled.webp",
  qrOpenBook: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/qr-book-1024x683.png",
  speakYourStoryComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/img.webp",
  writeItYourselfComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/img-1.webp",
  readHearComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/read-hero-img-opt-1024x666.png",
  promptsPhoneUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-1.jpg",
  recordPhoneUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-3.jpg",
  reviewTabletUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-4.jpg",
  archiveLaptopUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-6.jpg",
  coverFamilyKeepsakes: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/33-1-scaled-e1731069830924.webp",
  coverMomGuidingLight: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/29-1-scaled-e1731069961485.webp",
  coverTheTwoOfUs: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/20_2-2.webp",
  coverLoveStory: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/book-5.webp"
};

const targetDir = path.resolve("public/assets/storykeeper");
await mkdir(targetDir, { recursive: true });

for (const [name, url] of Object.entries(manifest)) {
  const ext = path.extname(new URL(url).pathname) || ".bin";
  const output = path.join(targetDir, `${name}${ext}`);
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`Failed: ${name} (${response.status})`);
    continue;
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(output, buffer);
  console.log(`Downloaded ${name}${ext}`);
}
