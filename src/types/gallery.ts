export interface Artwork {
  id: string;
  title: string;
  image: string;
  year: number;
  technique?: string;
  description?: string;
  featured?: boolean;
}

export interface Collection {
  id: string;
  title: string;
  year: number;
  description: string;
  spotify?: string;
  cover?: string;
  artworks: Artwork[];
}