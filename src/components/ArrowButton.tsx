import styles from "./ArrowButton.module.css";

interface ArrowButtonProps {
  direction: "previous" | "next";
  label: string;
  disabled: boolean;
  onClick?: () => void;
}

export default function ArrowButton({ direction, label, disabled, onClick }: ArrowButtonProps) {
  return (
    <button className={styles.arrow} aria-label={label} disabled={disabled} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d={direction === "next" ? "M9 4l8 8-8 8" : "M15 4l-8 8 8 8"} />
      </svg>
    </button>
  );
}
