"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_NUMBER } from "@/data/contact";
import { text, type PageText } from "@/data/text";
import type { Room } from "@/types/room";
import styles from "./BookingForm.module.css";

interface BookingFormProps {
  rooms: Room[];
  roomId: number;
  onRoomChange: (id: number) => void;
  t?: PageText;
}

/** Viewings are booked on WhatsApp only: submitting opens a chat with the request already written. */
export default function BookingForm({ rooms, roomId, onRoomChange, t = text.en }: BookingFormProps) {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const room = rooms.find((r) => r.id === roomId);
    if (!room || !WHATSAPP_NUMBER) return;
    const data = new FormData(event.currentTarget);
    const day = String(data.get("day") ?? "");
    const values: Record<string, string> = {
      name: String(data.get("name")).trim(),
      room: room.title,
      price: String(room.price),
      day: day
        ? new Date(`${day}T00:00`).toLocaleDateString(t.dateLocale, { weekday: "long", day: "numeric", month: "long" })
        : t.anyDay,
    };
    const message = t.message.replace(/\{(\w+)\}/g, (_, key: string) => values[key]);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setOpened(true);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.full}>
        <h2>{t.bookingTitle}</h2>
        <p>{t.bookingIntro}</p>
      </div>
      <label className={styles.full}>
        {t.yourName}
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        {t.room}
        <select name="room" value={roomId} onChange={(e) => onRoomChange(Number(e.target.value))}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id} disabled={!room.available}>
              {room.title}, RM {room.price}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t.day}
        <input name="day" type="date" />
      </label>
      <div className={styles.full}>
        <button className={styles.button} disabled={!WHATSAPP_NUMBER}>
          {t.askOnWhatsApp}
        </button>
      </div>
      <p className={styles.full} role="status">
        {!WHATSAPP_NUMBER ? t.noNumber : opened && t.whatsAppOpened}
      </p>
    </form>
  );
}
