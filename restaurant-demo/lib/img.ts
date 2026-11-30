// Photos are free-to-use images from Unsplash (unsplash.com/license),
// served from Unsplash's own CDN so each request is sized and compressed.
export const img = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const srcSet = (id: string, widths = [480, 800, 1200, 1600, 2000]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(", ");

export const photos = {
  grill: "1555939594-58d7cb561ad1",
  spices: "1784501025488-001592b6ee31",
  dining: "1587574293340-e0011c4e8ecf",
  tikka: "1772730064951-89b427965dbc",
  biryani: "1631515243349-e0cb75fb8d3a",
  samosa: "1601050690597-df0568f70950",
  kebabNaan: "1781332146555-5507a0fc9bc9",
  bowls: "1767114915989-c6ab3c8fc42e",
  chicken: "1527477396000-e27163b481c2",
  skewers: "1781332143834-19a40f746cd9",
  spread: "1728910156510-77488f19b152",
  table: "1537047902294-62a40c20a6ae",
  room: "1729394405518-eaf2a0203aa7",
};
