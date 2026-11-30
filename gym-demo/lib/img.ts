// Photos are free-to-use images from Unsplash (unsplash.com/license),
// served from Unsplash's own CDN so each request is sized and compressed.
export const img = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const srcSet = (id: string, widths = [480, 800, 1200, 1600, 2000]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(", ");

export const photos = {
  hero: "1605296867304-46d5465a13f1",
  floor: "1778828494354-9b717d36dc99",
  womanHeavy: "1772450014622-1c209d012c2e",
  ropes: "1758875569612-94d5e0f1a35f",
  setup: "1517836357463-d25dfeac3438",
  mono: "1526506118085-60ce8714f8c5",
  rope: "1548690312-e3b507d8c110",
  womanBar: "1722925541142-5db2668ca492",
  hoodie: "1577221084712-45b0445d2b00",
  dumbbell: "1581009146145-b5ef050c2e1e",
  machines: "1689877020200-403d8542d95d",
  lift: "1761839258420-5c3e2f2e2a74",
};
