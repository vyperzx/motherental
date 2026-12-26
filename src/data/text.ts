import { inBothLanguages } from "@/lib/language";

/** Everything on the page that isn't about one room, one shared space or one FAQ. */
export const text = inBothLanguages((t) => ({
  pageTitle: t("MotheRental: rooms for women near LRT Damai", "MotheRental: bilik untuk wanita berhampiran LRT Damai"),
  switchLanguage: t("Tukar ke Bahasa Melayu", "Switch to English"), // read by someone who wants the other language
  faq: "FAQ", // short enough for a phone header in both languages
  book: t("Book a viewing", "Tempah lawatan"),
  bookShort: t("Book", "Tempah"),
  close: t("Close", "Tutup"),

  welcome: t("Welcome", "Selamat datang"),
  heading: t("Home, sweet room", "Rumahku syurgaku"),
  headingLines: [t("Home,", "Rumahku"), t("sweet room", "syurgaku")],
  intro: t(
    "Rooms for single women, five minutes’ walk from LRT Damai.",
    "Bilik untuk wanita bujang, lima minit berjalan kaki dari LRT Damai.",
  ),
  rooms: t("rooms", "bilik"),
  from: t("from", "dari"),
  each: t("each", "setiap satu"),
  aMonth: t("a month", "sebulan"),
  aMonthPerRoom: t("a month for the whole room", "sebulan untuk sebuah bilik"),
  notAvailable: t("a month, not available now", "sebulan, belum ada kekosongan"),
  seeRooms: t("See the rooms", "Lihat bilik"),
  shared: t("Shared by everyone in the house", "Dikongsi oleh semua penghuni rumah"),

  gallery: t("Photo gallery", "Galeri gambar"),
  cottage: t("Stitched cottage with a green door", "Sulaman rumah kecil berpintu hijau"),
  seeFullPhoto: t("See full photo", "Lihat gambar penuh"),
  fullPhoto: t("Full photo", "Gambar penuh"),
  previous: t("Previous", "Sebelumnya"),
  next: t("Next", "Seterusnya"),
  previousPhoto: t("Previous photo", "Gambar sebelumnya"),
  nextPhoto: t("Next photo", "Gambar seterusnya"),

  faqTitle: t("Good to know", "Perlu tahu"),
  faqLabel: t("Frequently asked questions", "Soalan lazim"),
  somethingElse: t("Something else?", "Ada soalan lain?"),

  bookingTitle: t("Come and see it", "Datang dan lihat sendiri"),
  bookingIntro: t(
    "Viewings are arranged on WhatsApp. We’ll write the message for you, and you press send.",
    "Lawatan diatur melalui WhatsApp. Kami sediakan mesejnya, anda cuma tekan hantar.",
  ),
  yourName: t("Your name", "Nama anda"),
  room: t("Room", "Bilik"),
  day: t("Day that suits you", "Hari yang sesuai"),
  messageUs: t("Message us on WhatsApp", "Mesej kami di WhatsApp"),
  askOnWhatsApp: t("Ask on WhatsApp", "Tanya di WhatsApp"),
  noNumber: t("WhatsApp booking isn’t open yet. Please check back soon.", "Tempahan WhatsApp belum dibuka. Sila cuba lagi nanti."),
  whatsAppOpened: t(
    "WhatsApp should open with your message written. Press send there to finish.",
    "WhatsApp akan dibuka dengan mesej anda. Tekan hantar di sana untuk selesai.",
  ),
  dateLocale: t("en-GB", "ms-MY"),
  /** {name}, {room}, {price} and {day} are filled in from the form. */
  message: t(
    "Hi, I’m {name}. I’d like to view {room} (RM {price} a month). Day: {day}.",
    "Hai, saya {name}. Saya ingin melihat {room} (RM {price} sebulan). Hari: {day}.",
  ),
  anyDay: t("any day", "mana-mana hari"),
}));

export type PageText = (typeof text)["en"];
