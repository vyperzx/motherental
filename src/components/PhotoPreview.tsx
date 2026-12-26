"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { PageText } from "@/data/text";
import type { RoomPhoto } from "@/types/room";
import ArrowButton from "./ArrowButton";
import styles from "./PhotoPreview.module.css";

interface PhotoPreviewProps {
  title: string;
  photo: RoomPhoto;
  onPrevious?: () => void;
  onNext?: () => void;
  t: PageText;
}

/** The whole, uncropped photo. Leave out onPrevious or onNext at either end of the gallery. */
export default function PhotoPreview({ title, photo, onPrevious, onNext, t }: PhotoPreviewProps) {
  // Width divided by height, read from the photo itself so it can fill the screen without distortion.
  const [ratio, setRatio] = useState(0.75);

  return (
    <figure className={styles.preview}>
      <Image
        key={photo.src}
        className={styles.photo}
        src={photo.src}
        alt={photo.alt}
        width={1600}
        height={1600}
        sizes="94vw"
        loading="eager"
        style={{ "--ratio": ratio } as CSSProperties}
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      <figcaption className={styles.bar}>
        <ArrowButton direction="previous" label={t.previousPhoto} disabled={!onPrevious} onClick={onPrevious} />
        <span className={styles.title}>{title}</span>
        <ArrowButton direction="next" label={t.nextPhoto} disabled={!onNext} onClick={onNext} />
      </figcaption>
    </figure>
  );
}
