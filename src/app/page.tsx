import HoopGallery from "@/components/HoopGallery";
import { faqs } from "@/data/faqs";
import { rooms } from "@/data/rooms";
import { spaces } from "@/data/spaces";

export default function Home() {
  return <HoopGallery rooms={rooms} spaces={spaces} faqs={faqs} />;
}
