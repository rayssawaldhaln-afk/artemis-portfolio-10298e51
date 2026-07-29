import type { GalleryItem } from "@/types/gallery";

interface GalleryCardProps {
  work: GalleryItem;
}

{
  id: 7,
  title: "Minha Nova Arte",
  category: "Ilustração",
  image: artwork07,
  aspect: "square",
}

export function GalleryCard({ work }: Props) {
  return (
    <article className="gallery-card group">

      <div
        className={`overflow-hidden rounded-2xl ${
          work.aspect === "square"
            ? "aspect-square"
            : work.aspect === "classic"
            ? "aspect-[4/3]"
            : "aspect-video"
        }`}
      >
        <img
          src={work.image}
          alt={work.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-4">

        <h3 className="text-lg font-semibold">
          {work.title}
        </h3>

        <p className="text-sm text-muted-foreground">
          {work.category}
        </p>

      </div>

    </article>
  );
}

<article className="gallery-card group"></article>