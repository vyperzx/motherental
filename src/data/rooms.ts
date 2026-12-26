import { inBothLanguages } from "@/lib/language";
import type { Room } from "@/types/room";

// Descriptions and sizes are hidden for now: remove the "//" in front of one to show it again. Check the sizes first.
export const rooms = inBothLanguages<Room[]>((t) => [
  {
    id: 1,
    title: t("Room 1", "Bilik 1"),
    titleLines: [t("Room 1", "Bilik 1")],
    // description: t("Furnished with a single bed, a two-door wardrobe and a small shelf.", "Lengkap dengan katil bujang, almari dua pintu dan rak kecil."),
    price: 500,
    // size: "12 m²",
    amenities: [t("Up to 2 people", "Maksimum 2 orang"), t("furnished", "berperabot"), t("ceiling fan", "kipas siling"), t("shared bathroom", "bilik air kongsi")],
    available: true,
    photos: [{ src: "/photos/room1.jpeg", alt: t("Single bed, open shelf and dark wardrobe in a white room", "Katil bujang, rak terbuka dan almari gelap di dalam bilik putih") }],
    art: "singleBed",
    cloth: "#f9ccd5",
  },
  {
    id: 2,
    title: t("Room 2", "Bilik 2"),
    titleLines: [t("Room 2", "Bilik 2")],
    // description: t("An empty room with plain walls and a tiled floor, ready for your own furniture.", "Bilik tanpa perabot dengan dinding putih dan lantai berjubin, sedia untuk perabot anda sendiri."),
    price: 500,
    // size: "18 m²",
    amenities: [t("Up to 2 people", "Maksimum 2 orang"), t("unfurnished", "tanpa perabot"), t("ceiling fan", "kipas siling"), t("shared bathroom", "bilik air kongsi")],
    available: true,
    photos: [{ src: "/photos/room2-cropped.jpeg", alt: t("Empty white room with a ceiling fan and tiled floor", "Bilik putih kosong dengan kipas siling dan lantai berjubin"), focus: "50% 0%" }],
    art: "doubleBed",
    cloth: "#ffdc85",
  },
]);
