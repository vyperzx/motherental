import { Room } from '@/types/room';

export const rooms: Room[] = [
  {
    id: 1,
    title: "Cozy Single Room",
    description: "Perfect for students or young professionals. Bright and comfortable with all essential amenities.",
    price: 450,
    size: "12 m²",
    amenities: ["WiFi", "Furnished", "Shared Bathroom", "Heating"],
    available: true,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    title: "Spacious Double Room",
    description: "Large room with plenty of natural light, ideal for couples or those needing extra space.",
    price: 650,
    size: "18 m²",
    amenities: ["WiFi", "Furnished", "Private Bathroom", "Heating", "Balcony"],
    available: true,
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    title: "Premium En-Suite Room",
    description: "Luxury room with private bathroom and modern amenities. Perfect for professionals.",
    price: 800,
    size: "20 m²",
    amenities: ["WiFi", "Furnished", "Private Bathroom", "Heating", "AC", "Desk"],
    available: true,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60",
  },
];
