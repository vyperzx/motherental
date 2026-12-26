import type { ArtName } from "@/lib/stitch";

export interface RoomPhoto {
  src: string;
  alt: string;
  /** CSS object-position, for photos whose subject is off-centre. */
  focus?: string;
}

/** A part of the house everyone uses. */
export interface SharedSpace {
  title: string;
  titleLines: string[];
  description?: string;
  photos: RoomPhoto[];
}

export interface Room {
  id: number;
  title: string;
  /** The title split into the lines it is stitched on. */
  titleLines: string[];
  description?: string;
  /** Monthly rent in ringgit. */
  price: number;
  size?: string;
  amenities: string[];
  available: boolean;
  /** Each photo gets its own slide in the gallery. */
  photos: RoomPhoto[];
  /** Stitched picture shown above the title. */
  art: ArtName;
  /** Background colour of the room's page. */
  cloth: string;
}
