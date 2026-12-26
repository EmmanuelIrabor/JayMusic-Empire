import jhay from "../../public/media/jhay.jpg";
import meeza from "../../public/media/meeza.jpg";

export const artists = [
  { name: "Meeza", code: "JME-015", genre: "Afro-fusion · Lagos / London", image: meeza, bio: "Silky Afro-fusion melodies and nocturnal R&B cadences layered over warm analog sub-bass.", tracks: [["Crown in Velvet", "03:28"], ["Midnight Eko", "04:05"]] },
  { name: "Jhay2unez", code: "JME-016", genre: "Hip-hop / Soul · London / Toronto", image: jhay, bio: "Architectural drum programming, chopped soul samples, and razor-sharp melodic production.", tracks: [["Obsidian Keys", "03:14"], ["Two-Tone Empire", "03:52"]] },
];

export const releases = [
  { code: "JME-016", title: "Crown in Velvet", artist: "Meeza", year: "2026", format: "LP", image: meeza, tracks: [["Crown in Velvet", "03:28"], ["Midnight Eko", "04:05"], ["Silver Travertine", "03:51"]] },
  { code: "JME-015", title: "Obsidian Keys", artist: "Jhay2unez", year: "2026", format: "EP", image: jhay, tracks: [] },
  { code: "JME-014", title: "Midnight Monograph", artist: "Kaelo Vance", year: "2025", format: "LP", image: null, tracks: [] },
  { code: "JME-013", title: "Two-Tone Empire", artist: "Meeza & Jhay2unez", year: "", format: "7\"", image: null, tracks: [] },
  { code: "JME-012", title: "Ivory Horizon", artist: "Nadia Sol", year: "2025", format: "EP", image: null, tracks: [] },
  { code: "JME-011", title: "Monoliths", artist: "Sienna Okafor", year: "", format: "12\"", image: null, tracks: [] },
  { code: "JME-010", title: "Studio Sessions Vol. I", artist: "Anthology", year: "2024", format: "LP", image: null, tracks: [] },
];

export const services = [
  { tab: "A&R", title: "A&R & Artist Development", summary: "Executive direction · Sound architecture", body: "Long-horizon sonic architecture for flagship talent, pairing vocalists and producers with bespoke arrangements, session musicians, and executive producers.", includes: ["Executive Production", "Studio Residencies", "Rollout Architecture"] },
  { tab: "Mix", title: "Analog Mastering & Mixing", summary: "24-bit tape · Dolby Atmos · Lacquer", body: "", includes: [] },
  { tab: "Sync", title: "Distribution & Sync", summary: "Global DSPs · Film & luxury placement", body: "", includes: [] },
  { tab: "Film", title: "Visual Monographs", summary: "35mm campaigns · Vinyl packaging", body: "", includes: [] },
];
