export const services = [
  {
    slug: "youtube-video-editing",
    name: "YouTube Video Editing",
    image: "travel",
    summary:
      "From a folder of takes to a well-paced story that keeps viewers watching.",
  },
  {
    slug: "short-form-video-editing",
    name: "Short-Form Video Editing",
    image: "surf",
    summary:
      "Find the hook in longer footage and build a tight vertical cut around it.",
  },
  {
    slug: "instagram-reels-editing",
    name: "Instagram Reels Editing",
    image: "fashion",
    summary:
      "Rhythmic, on-brand Reels with polished transitions and clean cover frames.",
  },
  {
    slug: "tiktok-video-editing",
    name: "TikTok Video Editing",
    image: "skate",
    summary:
      "Direct, conversational cuts with fast openings and readable captions.",
  },
  {
    slug: "podcast-video-editing",
    name: "Podcast Video Editing",
    image: "mic",
    summary:
      "Balanced dialogue, natural camera switches and standout clips for social.",
  },
  {
    slug: "corporate-video-editing",
    name: "Corporate Video Editing",
    image: "city",
    summary:
      "Clear interviews, training films and company stories in your brand voice.",
  },
  {
    slug: "promotional-video-editing",
    name: "Promotional Video Editing",
    image: "car",
    summary:
      "Product launches and campaigns cut around a single, memorable message.",
  },
  {
    slug: "wedding-video-editing",
    name: "Wedding Video Editing",
    image: "wedding",
    summary:
      "Cinematic highlights and full ceremonies shaped around real moments.",
  },
  {
    slug: "motion-graphics",
    name: "Motion Graphics & Animation",
    image: "orbit",
    summary:
      "Custom titles, animated graphics and visual explanations that fit your footage.",
  },
];

export const servicePath = (slug: string) => `/services/${slug}/`;
export const contactPath = (slug?: string) =>
  slug ? `/contact/?service=${slug}` : "/contact/";

export type Project = {
  id: string;
  name: string;
  category: string;
  image: string;
  seconds: number;
  description: string;
  published?: string; // Only set for verified work, using its actual ISO upload date.
};
export const projects: Project[] = [
  {
    id: "travel",
    name: "Beyond the Ridge",
    category: "YouTube Videos",
    image: "travel",
    seconds: 10,
    description:
      "A travel channel opener moving from forest trails to a mountain lake.",
  },
  {
    id: "fashion",
    name: "In Color",
    category: "Reels & Shorts",
    image: "fashion",
    seconds: 8,
    description: "A vertical fashion lookbook with cuts timed to the beat.",
  },
  {
    id: "studio",
    name: "On Air",
    category: "Podcasts",
    image: "mic",
    seconds: 8,
    description: "An opening sequence for a studio podcast.",
  },
  {
    id: "car",
    name: "Shift",
    category: "Promotional Videos",
    image: "car",
    seconds: 8,
    description: "An automotive teaser contrasting still details with speed.",
  },
  {
    id: "city",
    name: "New York at Work",
    category: "Corporate Videos",
    image: "city",
    seconds: 8,
    description: "An urban establishing sequence for a company film.",
  },
  {
    id: "surf",
    name: "Into the Blue",
    category: "Reels & Shorts",
    image: "surf",
    seconds: 6,
    description: "A vertical surf teaser built around a breaking wave.",
  },
  {
    id: "wedding",
    name: "Forever Together",
    category: "Weddings",
    image: "wedding",
    seconds: 8,
    description: "A romantic wedding highlight opening.",
  },
  {
    id: "orbit",
    name: "Orbit",
    category: "Motion Graphics",
    image: "orbit",
    seconds: 6,
    description: "A cinematic title treatment for a science fiction concept.",
  },
];
export const reel: Project = {
  id: "reel",
  name: "cliprovo Showreel",
  category: "Showreel",
  image: "orbit",
  seconds: 24,
  description:
    "A collection of concept edits across travel, fashion, sport and film.",
};
