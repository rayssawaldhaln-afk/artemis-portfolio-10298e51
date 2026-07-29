export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;

  aspect: "square" | "classic" | "wide";
}