import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export default function Display() {
  return (
    <div >
      <Carousel orientation="vertical" className="w-full h-[400px]">
        <CarouselContent>
          <CarouselItem>
            <Image
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=60"
              alt="Image 1"
              width={700}
              height={400}
              className="rounded-md object-cover"
            />
          </CarouselItem>

          <CarouselItem>
            <Image
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=60"
              alt="Image 1"
              width={700}
              height={400}
              className="rounded-md object-cover"
            />
          </CarouselItem>

          <CarouselItem>
            <Image
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=60"
              alt="Image 1"
              width={700}
              height={400}
              className="rounded-md object-cover"
            />
          </CarouselItem>
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
