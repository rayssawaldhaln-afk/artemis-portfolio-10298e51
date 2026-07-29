import { Collection } from "@/types/gallery";

export const collections: Collection[] = [
  {
    id: "featured",

    title: "Selected Works",

    year: 2026,

    description:
      "Uma seleção das obras que representam minha identidade artística.",

    spotify:
      "https://open.spotify.com/embed/playlist/SEU_LINK_AQUI",

    artworks: [
      {
        id: "01",

        title: "Artwork 01",

        image: "/portfolio/1.webp",

        year: 2026,
      },

      {
        id: "02",

        title: "Artwork 02",

        image: "/portfolio/2.webp",

        year: 2026,
      },

      {
        id: "03",

        title: "Artwork 03",

        image: "/portfolio/3.webp",

        year: 2026,
      },
    ],
  },
];