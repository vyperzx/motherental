"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Room } from "@/types/room";
import BookingForm from "./BookingForm";
import { StitchedArt, StitchedBorder, StitchedText } from "./Stitched";
import styles from "./FabricBook.module.css";

export default function FabricBook({ rooms }: { rooms: Room[] }) {
  const trackRef = useRef<HTMLElement>(null);
  const [page, setPage] = useState(0);
  const [roomId, setRoomId] = useState((rooms.find((r) => r.available) ?? rooms[0]).id);

  const pages = ["Cover", ...rooms.map((r) => r.title), "Book a viewing"];
  const lastPage = pages.length - 1;

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }, []);

  // Swiping, arrows and buttons all scroll the same track, so the page number follows the scroll.
  const handleScroll = () => {
    const track = trackRef.current;
    if (track) setPage(Math.round(track.scrollLeft / track.clientWidth));
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if ((event.target as HTMLElement).closest("input, select, textarea")) return;
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      goTo(Math.min(lastPage, Math.max(0, page + step)));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goTo, lastPage, page]);

  const book = (id: number) => {
    setRoomId(id);
    goTo(lastPage);
  };

  return (
    <div className={styles.book}>
      <nav className={styles.nav} aria-label="Pages">
        <button className={styles.logo} onClick={() => goTo(0)}>
          MotheRental
        </button>
        <ArrowButton label="Previous page" path="M15 4l-8 8 8 8" disabled={page === 0} onClick={() => goTo(page - 1)} />
        <div className={styles.dots}>
          {pages.map((title, i) => (
            <button key={title} aria-label={title} aria-current={i === page ? "page" : undefined} onClick={() => goTo(i)}>
              <i />
            </button>
          ))}
        </div>
        <ArrowButton label="Next page" path="M9 4l8 8-8 8" disabled={page === lastPage} onClick={() => goTo(page + 1)} />
      </nav>

      <main ref={trackRef} className={styles.track} onScroll={handleScroll}>
        <section className={`${styles.page} ${styles.cover}`}>
          <StitchedBorder color="#f9ccd5" className={styles.border} />
          <div>
            <h1 className="sr-only">Home, sweet room</h1>
            <StitchedText lines={["Home,", "sweet room"]} color="#ffe3e8" cols={120} className={styles.coverTitle} />
            <p>Furnished rooms for single women, five minutes’ walk from LRT Damai.</p>
            <button className={`${styles.button} ${styles.light}`} onClick={() => goTo(1)}>
              Turn the page
            </button>
          </div>
          <StitchedArt name="cottage" label="Stitched cottage with a green door" className={styles.cottage} />
        </section>

        {rooms.map((room) => (
          <section key={room.id} className={`${styles.page} ${styles.room}`} style={{ backgroundColor: room.cloth }}>
            <div className={styles.details}>
              <StitchedArt name={room.art} className={styles.roomArt} />
              <h2 className="sr-only">{room.title}</h2>
              <StitchedText lines={room.titleLines} color="#a5142f" cols={96} className={styles.roomTitle} />
              <p>{room.description}</p>
              <p className={styles.facts}>{[room.size, ...room.amenities].join(", ")}</p>
              <p className={styles.price}>
                RM {room.price} <small>a month</small>
              </p>
              <button className={styles.button} disabled={!room.available} onClick={() => book(room.id)}>
                {room.available ? "Book a viewing" : "Not available"}
              </button>
            </div>
            <div className={styles.photos}>
              {room.photos.map((photo, i) => (
                <div key={photo.src}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={i === 0 ? "(max-width: 760px) 66vw, 36vw" : "(max-width: 760px) 34vw, 19vw"}
                  />
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className={`${styles.page} ${styles.booking}`}>
          <BookingForm rooms={rooms} roomId={roomId} onRoomChange={setRoomId} />
        </section>
      </main>
    </div>
  );
}

interface ArrowButtonProps {
  label: string;
  path: string;
  disabled: boolean;
  onClick: () => void;
}

function ArrowButton({ label, path, disabled, onClick }: ArrowButtonProps) {
  return (
    <button className={styles.arrow} aria-label={label} disabled={disabled} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d={path} />
      </svg>
    </button>
  );
}
