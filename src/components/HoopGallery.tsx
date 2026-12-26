"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import type { Faq } from "@/data/faqs";
import { text } from "@/data/text";
import type { Language } from "@/lib/language";
import type { Room, SharedSpace } from "@/types/room";
import ArrowButton from "./ArrowButton";
import BookingForm from "./BookingForm";
import CloseButton from "./CloseButton";
import FaqList from "./FaqList";
import PhotoPreview from "./PhotoPreview";
import { StitchedArt, StitchedText } from "./Stitched";
import styles from "./HoopGallery.module.css";

interface HoopGalleryProps {
  rooms: Record<Language, Room[]>;
  spaces: Record<Language, SharedSpace[]>;
  faqs: Record<Language, Faq[]>;
}

const LANGUAGE_KEY = "motherental-language";

export default function HoopGallery({ rooms: allRooms, spaces: allSpaces, faqs: allFaqs }: HoopGalleryProps) {
  const [language, setLanguage] = useState<Language>("en");
  const rooms = allRooms[language];
  const spaces = allSpaces[language];
  const t = text[language];

  const trackRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDialogElement>(null);
  const faqRef = useRef<HTMLDialogElement>(null);
  const previewRef = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  // The slide whose photo is open in full, or 0 for none.
  const [preview, setPreview] = useState(0);
  const firstAvailable = rooms.find((r) => r.available) ?? rooms[0];
  const [roomId, setRoomId] = useState(firstAvailable.id);

  // Slide 0 is the stitched cottage. Every photo after it has its own slide, and every place its own button.
  const places: (Room | SharedSpace)[] = [...rooms, ...spaces];
  const photos = places.flatMap((place) => place.photos.map((photo) => ({ place, photo })));
  const lastSlide = photos.length;
  const place = slide > 0 ? photos[slide - 1].place : null;
  const room = rooms.find((r) => r === place) ?? null;
  const title = place?.title ?? t.heading;
  const lowestPrice = Math.min(...rooms.map((r) => r.price));
  const samePrice = rooms.every((r) => r.price === lowestPrice);
  const stops = [
    { label: t.welcome, first: 0, current: !place },
    ...places.map((p) => ({
      label: p.title,
      first: photos.findIndex((photo) => photo.place === p) + 1,
      current: p === place,
    })),
  ];

  // Remember the visitor's language. Storage can be blocked, and then the page simply starts in English.
  useEffect(() => {
    try {
      if (localStorage.getItem(LANGUAGE_KEY) === "ms") setLanguage("ms");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const switchLanguage = () => {
    const other = language === "en" ? "ms" : "en";
    setLanguage(other);
    try {
      localStorage.setItem(LANGUAGE_KEY, other);
    } catch {}
  };

  const goTo = useCallback((index: number, instant = false) => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * track.clientWidth, behavior: instant || reduced ? "instant" : "smooth" });
  }, []);

  // Swiping, arrows and buttons all scroll the same track, so the slide number follows the scroll.
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setSlide(Math.min(lastSlide, Math.max(0, Math.round(track.scrollLeft / track.clientWidth))));
  };

  // Stay on the same photo when the hoop changes size, for example when a phone is turned sideways.
  const slideRef = useRef(slide);
  useEffect(() => {
    slideRef.current = slide;
  }, [slide]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let width = track.clientWidth;
    const observer = new ResizeObserver(() => {
      if (track.clientWidth === width) return;
      width = track.clientWidth;
      track.scrollTo({ left: slideRef.current * width, behavior: "instant" });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const showPhoto = useCallback(
    (index: number) => {
      setPreview(index);
      goTo(index, true); // keep the hoop behind the preview on the same photo
    },
    [goTo],
  );
  const openPreview = (index: number) => {
    showPhoto(index);
    previewRef.current?.showModal();
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (bookingRef.current?.open || faqRef.current?.open) return;
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      if (preview) showPhoto(Math.min(lastSlide, Math.max(1, preview + step)));
      else goTo(Math.min(lastSlide, Math.max(0, slide + step)));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goTo, lastSlide, preview, showPhoto, slide]);

  const openBooking = () => {
    setRoomId(room?.available ? room.id : firstAvailable.id);
    bookingRef.current?.showModal();
  };
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <>
      <title>{t.pageTitle}</title>
      <main className={styles.gallery}>
        <header className={styles.header}>
          <button className={styles.logo} onClick={() => goTo(0)}>
            MotheRental
          </button>
          <div className={styles.actions}>
            <button className={styles.link} aria-haspopup="dialog" onClick={() => faqRef.current?.showModal()}>
              {t.faq}
            </button>
            <button
              className={styles.language}
              lang={language === "en" ? "ms" : "en"}
              aria-label={t.switchLanguage}
              title={t.switchLanguage}
              onClick={switchLanguage}
            >
              <span data-current={language === "en" || undefined}>EN</span>
              <span data-current={language === "ms" || undefined}>BM</span>
            </button>
            <button className={`${styles.button} ${styles.light}`} aria-haspopup="dialog" aria-label={t.book} onClick={openBooking}>
              <span className={styles.wide}>{t.book}</span>
              <span className={styles.narrow}>{t.bookShort}</span>
            </button>
          </div>
        </header>

        <section className={styles.info} aria-live="polite">
          <h1 className="sr-only">{title}</h1>
          <StitchedText
            key={title}
            lines={place?.titleLines ?? t.headingLines}
            color="#ffffff"
            cols={118}
            className={styles.title}
          />
          {room ? (
            <div className={styles.details}>
              {room.description && <p>{room.description}</p>}
              <p className={styles.facts}>{[room.size, ...room.amenities].filter(Boolean).join(", ")}</p>
              <p className={styles.price}>
                RM {room.price} <small>{room.available ? t.aMonthPerRoom : t.notAvailable}</small>
              </p>
            </div>
          ) : place ? (
            <div className={styles.details}>
              {place.description && <p>{place.description}</p>}
              <p className={styles.facts}>{t.shared}</p>
            </div>
          ) : (
            <div className={styles.details}>
              <p>{t.intro}</p>
              <p className={styles.facts}>
                {rooms.length} {t.rooms}, {samePrice ? "" : `${t.from} `}RM {lowestPrice} {t.aMonth}
                {samePrice && ` ${t.each}`}
              </p>
              <button className={styles.button} onClick={() => goTo(1)}>
                {t.seeRooms}
              </button>
            </div>
          )}
        </section>

        <div className={styles.hoop}>
          <div className={styles.ring} />
          <div
            ref={trackRef}
            className={styles.track}
            onScroll={handleScroll}
            tabIndex={0}
            role="region"
            aria-label={t.gallery}
          >
            <div className={styles.slide}>
              <StitchedArt name="cottage" label={t.cottage} className={styles.cottage} />
            </div>
            {photos.map(({ photo }, i) => (
              <div key={photo.src} className={styles.slide}>
                <button
                  className={styles.zoom}
                  aria-label={`${t.seeFullPhoto}: ${photo.alt}`}
                  onClick={() => openPreview(i + 1)}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 760px) 82vw, 54vw"
                    style={{ objectPosition: photo.focus }}
                  />
                  <span>{t.seeFullPhoto}</span>
                </button>
              </div>
            ))}
          </div>
          <div className={styles.stitching} />
        </div>

        <footer className={styles.footer}>
          <p>© 2026 Mother Rental</p>
          <div className={styles.controls}>
            <ArrowButton direction="previous" label={t.previous} disabled={slide === 0} onClick={() => goTo(slide - 1)} />
            <div className={styles.dots}>
              {stops.map(({ label, first, current }) => (
                <button key={label} aria-label={label} aria-current={current || undefined} onClick={() => goTo(first)}>
                  <i />
                </button>
              ))}
            </div>
            <ArrowButton direction="next" label={t.next} disabled={slide === lastSlide} onClick={() => goTo(slide + 1)} />
          </div>
        </footer>
      </main>

      <dialog
        ref={previewRef}
        className={`${styles.dialog} ${styles.photoDialog}`}
        aria-label={t.fullPhoto}
        onClick={closeOnBackdrop}
        onClose={() => setPreview(0)}
      >
        <CloseButton label={t.close} onClick={() => previewRef.current?.close()} />
        {preview > 0 && (
          <PhotoPreview
            t={t}
            title={photos[preview - 1].place.title}
            photo={photos[preview - 1].photo}
            onPrevious={preview > 1 ? () => showPhoto(preview - 1) : undefined}
            onNext={preview < lastSlide ? () => showPhoto(preview + 1) : undefined}
          />
        )}
      </dialog>

      <dialog ref={faqRef} className={styles.dialog} aria-label={t.faqLabel} onClick={closeOnBackdrop}>
        <CloseButton label={t.close} onClick={() => faqRef.current?.close()} />
        <FaqList faqs={allFaqs[language]} t={t} />
      </dialog>

      <dialog ref={bookingRef} className={styles.dialog} aria-label={t.book} onClick={closeOnBackdrop}>
        <CloseButton label={t.close} onClick={() => bookingRef.current?.close()} />
        <BookingForm rooms={rooms} roomId={roomId} onRoomChange={setRoomId} t={t} />
      </dialog>
    </>
  );
}
