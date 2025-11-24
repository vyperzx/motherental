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
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&auto=format&fit=crop&q=60"
    ],
  },
  {
    id: 2,
    title: "Spacious Double Room",
    description: "Large room with plenty of natural light, ideal for couples or those needing extra space.",
    price: 650,
    size: "18 m²",
    amenities: ["WiFi", "Furnished", "Private Bathroom", "Heating", "Balcony"],
    available: true,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60"
    ],
  },
  {
    id: 3,
    title: "Premium En-Suite Room",
    description: "Luxury room with private bathroom and modern amenities. Perfect for professionals.",
    price: 800,
    size: "20 m²",
    amenities: ["WiFi", "Furnished", "Private Bathroom", "Heating", "AC", "Desk"],
    available: true,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&auto=format&fit=crop&q=60"
    ],
  },
];
