import { inBothLanguages } from "@/lib/language";

export interface Faq {
  question: string;
  answer: string;
}

// In the order people are most likely to ask.
export const faqs = inBothLanguages<Faq[]>((t) => [
  {
    question: t("How much do I pay to move in?", "Berapa perlu dibayar untuk masuk?"),
    answer: t(
      "A deposit of one month’s rent, plus your first month’s rent.",
      "Deposit sebanyak sebulan sewa, serta sewa bulan pertama.",
    ),
  },
  {
    question: t("Is the rent per room or per person?", "Sewa dikira ikut bilik atau ikut orang?"),
    answer: t(
      "Per room. If two of you share, you split the rent between you.",
      "Ikut bilik. Jika berdua, sewa dibahagi antara anda berdua.",
    ),
  },
  {
    question: t("Who pays the bills?", "Siapa yang bayar bil?"),
    answer: t(
      "Renters pay for water and electricity. You can split the bills with your roommate. WiFi is not included.",
      "Penyewa membayar bil air dan elektrik. Bil boleh dikongsi dengan rakan sebilik. WiFi tidak disediakan.",
    ),
  },
  {
    question: t("What is the minimum stay?", "Berapa lama tempoh sewa minimum?"),
    answer: t(
      "One year. Please give one week’s notice before you move out.",
      "Satu tahun. Sila beri notis seminggu sebelum keluar.",
    ),
  },
  {
    question: t("Where is the house?", "Di mana lokasi rumah ini?"),
    answer: t(
      "Lorong Keramat 21, Kampung Datuk Keramat. We give you the house number once your viewing is confirmed.",
      "Lorong Keramat 21, Kampung Datuk Keramat. Nombor rumah diberikan selepas lawatan anda disahkan.",
    ),
  },
  {
    question: t("How many people live in the house?", "Berapa orang tinggal di rumah ini?"),
    answer: t(
      "Up to four, with no more than two in a room. Everyone shares one bathroom.",
      "Paling ramai empat orang, dan tidak lebih dua orang sebilik. Semua penghuni berkongsi satu bilik air.",
    ),
  },
  {
    question: t("Can my boyfriend or husband visit?", "Bolehkah teman lelaki atau suami saya datang?"),
    answer: t(
      "No. Boys and men are not allowed in the house, even if you are married. Please meet them outside.",
      "Tidak. Lelaki, termasuk kanak-kanak lelaki, tidak dibenarkan masuk ke rumah, walaupun anda sudah berkahwin. Sila berjumpa di luar.",
    ),
  },
  {
    question: t("Can female friends or family visit?", "Bolehkah kawan atau keluarga perempuan datang?"),
    answer: t(
      "No. Visitors are not allowed, and nobody can stay overnight.",
      "Tidak. Pelawat tidak dibenarkan, dan tiada sesiapa boleh bermalam.",
    ),
  },
  {
    question: t("Is there parking?", "Ada tempat letak kenderaan?"),
    answer: t(
      "No, there is no parking for cars or motorbikes.",
      "Tiada, sama ada untuk kereta atau motosikal.",
    ),
  },
  {
    question: t("Can I cook?", "Boleh memasak?"),
    answer: t(
      "Yes, you can cook in the shared kitchen.",
      "Boleh, di dapur kongsi.",
    ),
  },
  {
    question: t("Is there air conditioning?", "Ada penghawa dingin?"),
    answer: t(
      "No. The rooms have ceiling fans.",
      "Tiada. Setiap bilik ada kipas siling.",
    ),
  },
  {
    question: t("When and how do I pay the rent?", "Bila dan bagaimana sewa dibayar?"),
    answer: t(
      "You pay the first month when you move in. After that first month, rent is due every month. Pay by transfer to the landlord’s account.",
      "Sewa bulan pertama dibayar semasa anda masuk. Selepas bulan pertama, sewa perlu dibayar setiap bulan. Bayar melalui pindahan ke akaun tuan rumah.",
    ),
  },
  {
    question: t("Is there a curfew?", "Ada waktu berkurung?"),
    answer: t(
      "No, you can come and go at any time.",
      "Tiada. Anda bebas keluar masuk pada bila-bila masa.",
    ),
  },
  {
    question: t("Can I smoke or keep a pet?", "Boleh merokok atau membela haiwan?"),
    answer: t(
      "No. Smoking and pets are strictly not allowed.",
      "Tidak. Merokok dan haiwan peliharaan dilarang sama sekali.",
    ),
  },
  {
    question: t("Where do my parcels go?", "Di mana bungkusan saya dihantar?"),
    answer: t(
      "On the table at the front of the house.",
      "Di atas meja di hadapan rumah.",
    ),
  },
  {
    question: t("Who cleans the house?", "Siapa yang membersihkan rumah?"),
    answer: t(
      "The renters do. Please keep the shared areas clean and hygienic.",
      "Penyewa sendiri. Sila jaga kebersihan ruang kongsi.",
    ),
  },
  {
    question: t("Who do I contact if something breaks?", "Siapa perlu dihubungi jika ada kerosakan?"),
    answer: t(
      "The landlord.",
      "Tuan rumah.",
    ),
  },
  {
    question: t("What if my clothes fall off the drying line?", "Bagaimana jika baju saya jatuh dari ampaian?"),
    answer: t(
      "Please pick them up yourself.",
      "Sila kutip sendiri.",
    ),
  },
]);
