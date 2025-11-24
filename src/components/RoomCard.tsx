import Image from "next/image";
import { Room } from "@/types/room";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48">
        <Carousel className="w-full h-full">
          <CarouselContent>
            {room.images.map((image, index) => (
              <CarouselItem key={index} className="relative h-48">
                <Image
                  src={image}
                  alt={`${room.title} - Image ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
        {room.available ? (
          <span className="absolute top-4 right-4 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Available
          </span>
        ) : (
          <span className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Rented
          </span>
        )}
      </div>
      
      <div className="p-6">
        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {room.title}
        </h4>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {room.description}
        </p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${room.price}
            <span className="text-sm text-gray-500 dark:text-gray-400">/month</span>
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            {room.size}
          </span>
        </div>
        
        <div className="mb-4">
          <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Amenities:
          </h5>
          <div className="flex flex-wrap gap-2">
            {room.amenities.map((amenity, index) => (
              <span
                key={index}
                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>
        
        <button
          className={`w-full py-2 rounded-lg font-semibold transition ${
            room.available
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          disabled={!room.available}
        >
          {room.available ? "Contact Us" : "Not Available"}
        </button>
      </div>
    </div>
  );
}
