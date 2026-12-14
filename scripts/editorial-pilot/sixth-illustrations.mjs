/** VPI original geometric editorial artwork. No stock, generated photographs or purported clients. */
import sharp from "sharp";
import { writeFileSync } from "node:fs";
const artworks = {
  switch: [
    "#e5f0ec",
    "#275b5c",
    "#d4a778",
    `<rect x="220" y="170" width="365" height="450" rx="25" fill="#fffdf5"/><rect x="850" y="220" width="365" height="400" rx="25" fill="#fffdf5"/><path d="M285 280h225m-225 85h170m-170 85h205M915 320h225m-225 85h170m-170 85h205"/><path d="M620 330q95-110 190 0l-50-5m50 5-15-50M810 495q-95 110-190 0l50 5m-50-5 15 50" fill="none" stroke-width="15"/><circle cx="404" cy="547" r="24" fill="#d4a778" stroke="none"/><circle cx="1033" cy="547" r="24" fill="#275b5c" stroke="none"/>`,
  ],
  underwriting: [
    "#eee9df",
    "#6d6850",
    "#b68b65",
    `<rect x="260" y="150" width="540" height="520" rx="14" fill="#fffdf5"/><path d="M345 240h340m-340 85h240m-240 85h295m-295 85h180"/><circle cx="900" cy="430" r="142" fill="#e2eadf" stroke-width="16"/><path d="m1005 535 140 140" stroke-width="35"/><path d="m835 425 45 45 90-105" fill="none" stroke-width="15"/>`,
  ],
  nomad: [
    "#e5ebf5",
    "#3e5b7f",
    "#d3ac75",
    `<circle cx="1010" cy="280" r="165" fill="#fffdf5"/><ellipse cx="1010" cy="280" rx="75" ry="165" fill="none"/><path d="M845 280h330m-295-90h260m-260 180h260"/><rect x="260" y="270" width="510" height="300" rx="16" fill="#fffdf5" stroke-width="13"/><path d="M200 600h630l-55 45H255Z" fill="#d3ac75"/><path d="M385 420h230m-115-65v130" stroke-width="14"/><path d="M815 525q165 110 385-20" stroke-dasharray="12 20" fill="none"/>`,
  ],
  income: [
    "#f0e5df",
    "#80574f",
    "#bca16c",
    `<rect x="180" y="180" width="450" height="465" rx="12" fill="#fffdf5"/><path d="M270 290h270m-270 70h160m-160 70h200"/><path d="M720 610h490M750 590V430h85v160m65 0V320h85v270m65 0V230h85v360" fill="#d7bca3" stroke-width="10"/><path d="M260 550h265" stroke-width="18"/><circle cx="355" cy="550" r="37" fill="#f0e5df" stroke-width="9"/><path d="M755 200h160" stroke-dasharray="14 13"/>`,
  ],
  parents: [
    "#eaeedf",
    "#536d4c",
    "#ca9b6b",
    `<path d="M195 520V330l210-150 210 150v190Z" fill="#fffdf5" stroke-width="8"/><rect x="355" y="370" width="95" height="150" fill="#ca9b6b" stroke="none"/><path d="M650 500q260 170 560-20" fill="none" stroke-width="11"/><circle cx="865" cy="282" r="48" fill="#fffdf5"/><circle cx="1030" cy="282" r="48" fill="#fffdf5"/><path d="M795 455v-70q70-68 140 0v70m25 0v-70q70-68 140 0v70" fill="#fffdf5" stroke-width="9"/><path d="M880 570v80m160-80v80"/>`,
  ],
  business: [
    "#e6eced",
    "#365e6b",
    "#c79e69",
    `<rect x="190" y="190" width="420" height="440" rx="12" fill="#fffdf5"/><path d="M265 290h260m-260 80h180m-180 80h230m-230 80h160"/><circle cx="950" cy="405" r="85" fill="#fffdf5" stroke-width="10"/><path d="M950 240V160m0 490v-80M785 405h-85m500 0h-85M830 285l-75-75m315 315 75 75M830 525l-75 75m315-315 75-75" stroke-width="10"/><circle cx="950" cy="130" r="40" fill="#c79e69"/><circle cx="950" cy="680" r="40" fill="#c79e69"/><circle cx="670" cy="405" r="40" fill="#c79e69"/><circle cx="1230" cy="405" r="40" fill="#c79e69"/>`,
  ],
};
for (const [id, [background, accent, gold, body]] of Object.entries(artworks)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810"><rect width="1440" height="810" fill="${background}"/><circle cx="1380" cy="40" r="330" fill="${accent}" opacity=".055"/><path d="M0 720q720-80 1440 0v90H0Z" fill="${accent}" opacity=".07"/><g stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${body}</g><path d="M90 95h170" stroke="${gold}" stroke-width="7"/></svg>`;
  writeFileSync(`docs/editorial-batch-six/illustrations/${id}.svg`, svg);
  await sharp(Buffer.from(svg))
    .webp({ quality: 90 })
    .toFile(`content/editorial-pilot/assets/${id}-hero.webp`);
}
