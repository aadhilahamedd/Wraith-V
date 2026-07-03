export interface Track {
  id: string;
  title: string;
  cover: string;
  releaseYear: string;
  tags: string[];
  spotify: string;
  appleMusic: string;
  youtube: string;
}

export const tracks: Track[] = [
  {
    id: "mada-trance",
    title: "Mada Trance",
    cover: "/made-trance.webp",
    releaseYear: "2023",
    tags: ["EDM", "Trance", "Kerala"],
    spotify: "https://open.spotify.com/track/mada-trance",
    appleMusic: "https://music.apple.com/track/mada-trance",
    youtube: "https://youtube.com/watch?v=mada-trance",
  },
  {
    id: "panthalchant",
    title: "Panthalchant",
    cover: "/panthalchant.webp",
    releaseYear: "2022",
    tags: ["Trap", "Fusion", "Electronic"],
    spotify: "https://open.spotify.com/track/panthalchant",
    appleMusic: "https://music.apple.com/track/panthalchant",
    youtube: "https://youtube.com/watch?v=panthalchant",
  },
  {
    id: "ottakam",
    title: "Ottakam",
    cover: "/ottakam.webp",
    releaseYear: "2025",
    tags: ["Bass", "Traditional", "Electronic"],
    spotify: "https://open.spotify.com/track/ottakam",
    appleMusic: "https://music.apple.com/track/ottakam",
    youtube: "https://youtube.com/watch?v=ottakam",
  },
  {
    id: "raahath",
    title: "RAAHATH",
    cover: "/raahath.webp",
    releaseYear: "2024",
    tags: ["Future Bass", "Cinematic"],
    spotify: "https://open.spotify.com/track/raahath",
    appleMusic: "https://music.apple.com/track/raahath",
    youtube: "https://youtube.com/watch?v=raahath",
  },
];
