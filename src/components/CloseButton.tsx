import styles from "./CloseButton.module.css";

/** An × that stays in the top corner of a dialog. Make it the dialog's first child. */
export default function CloseButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className={styles.corner}>
      <button className={styles.close} aria-label={label} onClick={onClick}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </div>
  );
}
