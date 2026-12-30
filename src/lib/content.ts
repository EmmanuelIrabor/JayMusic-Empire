import jhay from "../../public/media/jhay.jpg";
import meeza from "../../public/media/meeza.jpg";
import cassablanca from "../../public/media/cassablanca.jpeg";
import cheche from "../../public/media/cheche.jpeg";
import foladisco from "../../public/media/foladisco.jpeg";
import ctrl from "../../public/media/ctrl.jpeg";
import barry from "../../public/media/barry.jpeg";
import sho from "../../public/media/sho.jpeg";
import yng from "../../public/media/yng.jpeg";
import azeem from "../../public/media/azeem.jpg";
import type { StaticImageData } from "next/image";

export const artists = [
  { name: "Meeza", code: "JME-01", genre: "Afro-fusion · Lagos / NG", image: meeza, bio: "Meeza, born Azeem Adumadeyin Toluwalashe, is a Nigerian recording artist and songwriter carving out his place in the evolving Afrobeats landscape. Beginning his musical journey as a rapper in 2015 before transitioning into singing in 2020, he has developed a sound that blends expressive melodies, fluid vocals and relatable storytelling. Drawing influences from Afrobeats, Afropop and contemporary African sounds, Meeza continues to explore new sonic territories while building a distinct artistic identity. With releases including Gbona featuring Zinoleesky, Yawa, Peace, Believe, Journey and his project Azeem: The Greatest, he is steadily expanding his catalogue and positioning himself for a wider audience.", preview:"https://open.spotify.com/artist/0M8Q605RhroqG5TJWMBDuK?si=MGv8sN2YQqegsnSKPTAqag&utm_source=copy-link", tracks: [["Crown in Velvet", "03:28"], ["Midnight Eko", "04:05"]] },
  { name: "Jhay2unez", code: "JME-02", genre: "Afro-Beats · Lagos / NG", image: jhay, bio: "Jhay2unez, born Gabriel Temitayo Erogbogbo, is a Nigerian music producer and songwriter contributing to the evolution of contemporary African music. Originally from Ikorodu, Lagos, he developed an early interest in music through his family’s musical background, eventually turning that passion into a career in production. Recognised for his melodic sensibilities, infectious rhythms and versatile sound, Jhay2unez has built a growing catalogue of collaborations across the Afrobeats landscape. His production credits include records such as Young Jonn’s Sharpally and Jeje, Lil Kesh’s Lifestyle, Seyi Vibez’s Suddenly and Shoday and Ayo Maff’s Casablanca. Through his ability to translate creative ideas into compelling records, he continues to establish himself as a creative force within the African music industry.",preview:"https://open.spotify.com/playlist/2eQEXajq43VqopjqvDwZCV?si=zz3TvJtDT-a4wo5IhtCdjg&pi=GfAsXojlT_q84", tracks: [["Obsidian Keys", "03:14"], ["Two-Tone Empire", "03:52"]] },
];

export type CatalogItem = {
  title: string;
  artist: string;
  credit?: string;
  code?: string;
  format?: string;
  image: StaticImageData | null;
  tracks?: string[][];
};

export const releases: CatalogItem[] = [
  { code: "JME-01", title: "Azeem the Greatest EP", artist: "Meeza", format: "EP", image: azeem, tracks: [] },
];

export const songsCleared: CatalogItem[] = [
  { title: "Casablanca", artist: "Shoday", image: cassablanca },
  { title: "Che Che", artist: "Young Jonn", image: cheche },
  { title: "Disco", artist: "Fola", image: foladisco },
  { title: "CTRL", artist: "Kazez x Musta4a", image: ctrl },
  { title: "Jiggy Forever", artist: "Young Jonn", credit: "All production by Jhay2unez", image: yng },
  { title: "Kilode Feelings", artist: "Shoday", credit: "Produced by BY Linx", image: sho },
  { title: "Angel of My Life", artist: "Barry Jhay", credit: "Produced by BY Linx", image: barry },
  { title: "Done for Me", artist: "Barry Jhay", credit: "Produced by BY Linx", image: barry },
];

// export const releases = [
//   { code: "JME-016", title: "Crown in Velvet", artist: "Meeza", year: "2026", format: "LP", image: meeza, tracks: [["Crown in Velvet", "03:28"], ["Midnight Eko", "04:05"], ["Silver Travertine", "03:51"]] },
//   { code: "JME-015", title: "Obsidian Keys", artist: "Jhay2unez", year: "2026", format: "EP", image: jhay, tracks: [] },
//   { code: "JME-014", title: "Midnight Monograph", artist: "Kaelo Vance", year: "2025", format: "LP", image: null, tracks: [] },
//   { code: "JME-013", title: "Two-Tone Empire", artist: "Meeza & Jhay2unez", year: "", format: "7\"", image: null, tracks: [] },
//   { code: "JME-012", title: "Ivory Horizon", artist: "Nadia Sol", year: "2025", format: "EP", image: null, tracks: [] },
//   { code: "JME-011", title: "Monoliths", artist: "Sienna Okafor", year: "", format: "12\"", image: null, tracks: [] },
//   { code: "JME-010", title: "Studio Sessions Vol. I", artist: "Anthology", year: "2024", format: "LP", image: null, tracks: [] },
// ];


export const services = [
  {
    tab: "Management",
    title: "Artist & Talent Management",
    summary: "Career direction · Artist representation",
    body: "We handle the business and professional side of an artist's career, providing guidance, coordination and representation that allow talent to focus on creating and performing. From career planning and industry relations to project coordination and professional development, we work to create the structure artists need to grow.",
    includes: [
      "Artist Career Management",
      "Professional Representation",
      "Brand & Partnership Coordination",
      "Career Planning & Development",
    ],
  },
  {
    tab: "Distribution",
    title: "Music Distribution",
    summary: "Digital platforms · Global music reach",
    body: "Getting music out is easy. Getting it everywhere is our job. We coordinate the release and distribution of music across major streaming and digital platforms, helping artists make their work accessible to listeners worldwide. From release preparation to metadata and performance tracking, we support every stage of the distribution process.",
    includes: [
      "Digital Music Distribution",
      "Release Scheduling",
      "Metadata & Catalogue Management",
      "Streaming Performance Tracking",
    ],
  },
  {
    tab: "Marketing",
    title: "Music Marketing & Promotion",
    summary: "Audience growth · Campaign strategy",
    body: "Making noise, with a little more intention. We develop promotional strategies that help music connect with the right audiences. Through digital campaigns, social media promotion, content coordination and publicity efforts, we build awareness around artists and their releases while creating opportunities for meaningful audience growth.",
    includes: [
      "Music Release Campaigns",
      "Social Media Promotion",
      "Digital Advertising Coordination",
      "Publicity & Media Outreach",
    ],
  },
  {
    tab: "A&R",
    title: "A&R & Artist Development",
    summary: "Talent discovery · Creative direction",
    body: "Finding the sound, shaping the vision, spotting what's next. Our A&R approach focuses on discovering promising talent and helping artists develop their musical identity. We work with artists, producers and songwriters to refine creative direction, identify opportunities and bring musical projects from early concepts to finished releases.",
    includes: [
      "Talent Scouting & Recruitment",
      "Artist Development",
      "Creative & Musical Direction",
      "Recording & Project Coordination",
    ],
  },
  {
    tab: "Bookings",
    title: "Artist Bookings & Live Events",
    summary: "Live performances · Event representation",
    body: "We facilitate talent bookings for concerts, shows, festivals and other live entertainment events. Working with event organisers, promoters and artists, we coordinate performance enquiries, availability, booking arrangements and event-related communication to help bring the right talent to the right stage.",
    includes: [
      "Concert & Show Bookings",
      "Festival Performance Bookings",
      "Corporate & Private Event Bookings",
      "Artist & Event Coordination",
    ],
  },
];

