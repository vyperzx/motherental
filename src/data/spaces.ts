import { inBothLanguages } from "@/lib/language";
import type { SharedSpace } from "@/types/room";

// Shown in the gallery after the rooms, in this order.
// Lines starting with // are hidden from the page for now. Delete the // to show them again.
export const spaces = inBothLanguages<SharedSpace[]>((t) => [
  {
    title: t("Shared kitchen", "Dapur kongsi"),
    titleLines: [t("Shared", "Dapur"), t("kitchen", "kongsi")],
    // description: t("A two-burner hob, a sink and a long counter with cupboards underneath.", "Dapur gas dua tungku, sinki dan kaunter panjang dengan kabinet di bawahnya."),
    photos: [{ src: "/photos/kitchen.jpeg", alt: t("Kitchen counter with a hob and green cupboards under a window", "Kaunter dapur dengan tungku gas dan kabinet hijau di bawah tingkap") }],
  },
  {
    title: t("Shared bathroom", "Bilik air kongsi"),
    titleLines: [t("Shared", "Bilik air"), t("bathroom", "kongsi")],
    // description: t("Tiled throughout, with a hand shower, a mirror and a flush toilet.", "Berjubin sepenuhnya, dengan pancuran tangan, cermin dan tandas pam."),
    photos: [
      { src: "/photos/toilet1.jpeg", alt: t("Hand shower and mirror on a tiled wall", "Pancuran tangan dan cermin pada dinding berjubin") },
      { src: "/photos/toilet2.jpeg", alt: t("White toilet below a small window", "Tandas putih di bawah tingkap kecil"), focus: "50% 78%" },
    ],
  },
  {
    title: t("The hallway", "Ruang laluan"),
    titleLines: [t("The", "Ruang"), t("hallway", "laluan")],
    description: t("Runs through the middle of the house, with the shared fridge at one end.", "Terletak di tengah rumah, dengan peti sejuk kongsi di satu hujung."),
    photos: [
      { src: "/photos/hallway1.jpeg", alt: t("White-tiled hallway with a fridge and an open door at the far end", "Ruang laluan berjubin putih dengan peti sejuk dan pintu terbuka di hujung") },
      { src: "/photos/hallway2.jpeg", alt: t("The hallway from the front door, looking towards the kitchen", "Ruang laluan dari pintu hadapan, menghala ke dapur") },
    ],
  },
  {
    title: t("Front balcony", "Balkoni hadapan"),
    titleLines: [t("Front", "Balkoni"), t("balcony", "hadapan")],
    description: t("A covered walkway leads to the front door, which has a metal security grille.", "Laluan berbumbung menuju ke pintu hadapan yang dilengkapi gril keselamatan."),
    photos: [
      { src: "/photos/front-balcony.jpeg", alt: t("Covered walkway with a low wall and wide windows", "Laluan berbumbung dengan tembok rendah dan tingkap lebar") },
      { src: "/photos/frontdoor-trimmed.jpeg", alt: t("Front door with a white metal grille beside a window", "Pintu hadapan dengan gril besi putih di sebelah tingkap") },
    ],
  },
  {
    title: t("Back balcony", "Balkoni belakang"),
    titleLines: [t("Back", "Balkoni"), t("balcony", "belakang")],
    description: t("Where you do your laundry. The washing machine is out here.", "Tempat membasuh baju. Mesin basuh ada di sini."),
    photos: [{ src: "/photos/back-balcony.jpeg", alt: t("Narrow balcony with a washing machine and city towers beyond", "Balkoni sempit dengan mesin basuh dan menara bandar di kejauhan") }],
  },
]);
