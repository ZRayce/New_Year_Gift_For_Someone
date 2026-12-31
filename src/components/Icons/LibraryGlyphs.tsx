/**
 * Unified fine-line antique ink & brass icon system for
 * "A Letter Across the Stars".
 * Every glyph shares one cohesive visual grammar:
 *   - 24x24 optical grid (28x28 for diary etchings)
 *   - 1.35px stroke weight with rounded caps & joins
 *   - Restrained delicate geometry inspired by bookplates & brass instruments
 */

interface GlyphProps {
  size?: number;
  className?: string;
}

/** Cohesive fine-line beamed eighth-note (Soft Piano ON) */
export function PianoNoteGlyph({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.2 17.6V6.4L18.8 4.4V15.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.2 9.4L18.8 7.4" stroke="currentColor" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
      <ellipse cx="6.8" cy="17.8" rx="2.4" ry="1.8" transform="rotate(-14 6.8 17.8)" stroke="currentColor" strokeWidth="1.35" />
      <ellipse cx="16.4" cy="15.8" rx="2.4" ry="1.8" transform="rotate(-14 16.4 15.8)" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

/** Cohesive muted eighth-note (Soft Piano OFF) */
export function PianoMutedGlyph({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.2 17.6V6.4L18.8 4.4V15.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <ellipse cx="6.8" cy="17.8" rx="2.4" ry="1.8" transform="rotate(-14 6.8 17.8)" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
      <ellipse cx="16.4" cy="15.8" rx="2.4" ry="1.8" transform="rotate(-14 16.4 15.8)" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
      <path d="M4.2 19.8L19.8 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Fine-line brass chime bell (active vs muted state clearly legible) */
export function BrassChimeGlyph({
  size = 15,
  muted = false,
  className,
}: GlyphProps & { muted?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g opacity={muted ? 0.45 : 1}>
        <path
          d="M12 4.2V6M7.2 15.6C7.2 10.6 9 6.8 12 6.8C15 6.8 16.8 10.6 16.8 15.6L19 17.8H5L7.2 15.6Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10.1 18.1C10.1 19.3 10.9 20.1 12 20.1C13.1 20.1 13.9 19.3 13.9 18.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="12" cy="3.6" r="0.85" fill="currentColor" />
      </g>
      {!muted && (
        <>
          <path d="M4.4 9.6C4.9 8.2 5.6 7.1 6.6 6.3" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity="0.68" />
          <path d="M19.6 9.6C19.1 8.2 18.4 7.1 17.4 6.3" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity="0.68" />
        </>
      )}
      {muted && (
        <path d="M4.5 19.5L19.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      )}
    </svg>
  );
}

/** Fine-line volume wave glyph for "turn your volume up" phone hints */
export function VolumeWaveGlyph({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.6 9.4H7.6L12 5.6V18.4L7.6 14.6H4.6C4.1 14.6 3.7 14.2 3.7 13.7V10.3C3.7 9.8 4.1 9.4 4.6 9.4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M15.4 9.2C16.5 10.1 17.1 11 17.1 12C17.1 13 16.5 13.9 15.4 14.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17.8 6.8C19.6 8.2 20.5 10 20.5 12C20.5 14 19.6 15.8 17.8 17.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.68" />
    </svg>
  );
}

/** Fine-line fountain-pen arrow pointing right */
export function InkArrowRight({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 12H18.8M13.8 7.2L19.2 12L13.8 16.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Matching fine-line chevrons for constellation navigation */
export function ChevronInkLeft({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M14.8 6.4L9.2 12L14.8 17.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronInkRight({ size = 15, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9.2 6.4L14.8 12L9.2 17.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Slim curved arrow for "Revisit" */
export function ReturnInkGlyph({ size = 14, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.6 9.2H14.5C17.4 9.2 19.2 11.1 19.2 13.8C19.2 16.4 17.4 18.3 14.5 18.3H8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M9.2 5.6L5.2 9.2L9.2 12.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Open folio glyph for "Re-read the Letter" */
export function OpenFolioGlyph({ size = 14, className }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 6.8C10.2 5.5 7.4 5 4 5.5V17.8C7.4 17.3 10.2 17.8 12 19.1C13.8 17.8 16.6 17.3 20 17.8V5.5C16.6 5 13.8 5.5 12 6.8Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M12 6.8V19.1" stroke="currentColor" strokeWidth="1.15" opacity="0.65" />
      <path d="M6.8 9.2H9.6M6.8 12H9.6M14.4 9.2H17.2M14.4 12H17.2" stroke="currentColor" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

/** Matching cohesive antique ink etchings for MemoryScene diary pages */
export function MemoryEtching({ kind }: { kind: 'moon' | 'note' | 'quill' | 'spark' }) {
  if (kind === 'moon') {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M18.2 6.8A8.2 8.2 0 1 0 21.6 18.2A6.5 6.5 0 0 1 18.2 6.8Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20.4" cy="10.2" r="1.1" stroke="currentColor" strokeWidth="1.1" />
        <path d="M6.5 22.8H21.5" stroke="currentColor" strokeWidth="0.95" opacity="0.38" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'note') {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M4.6 12.6L23 6.2L18 22L13.6 15.8L4.6 12.6Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M13.6 15.8L22.6 6.6" stroke="currentColor" strokeWidth="1.05" opacity="0.6" strokeLinecap="round" />
        <path d="M6.6 22.2C8.4 21.2 10.2 19.8 11.8 18" stroke="currentColor" strokeWidth="0.95" strokeDasharray="2 2.4" opacity="0.52" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'quill') {
    return (
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M21.8 5.6C16.2 6.5 10.6 11.4 8.2 19.1L6.4 22.4L9.7 20.6C17.4 18.2 21.8 12.5 21.8 5.6Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M20.2 7.4L9.2 19.6" stroke="currentColor" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
        <path d="M5 23.2H16.5" stroke="currentColor" strokeWidth="0.9" opacity="0.38" strokeLinecap="round" />
      </svg>
    );
  }
  // Refined double serif opening quotation etching for "Hey, wanna play?"
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="9.6" cy="14.6" r="2.3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7.3 14.2C7.3 10.6 8.9 8.2 11.4 7.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="18.2" cy="14.6" r="2.3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M15.9 14.2C15.9 10.6 17.5 8.2 20 7.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6.8 21.2H21.2" stroke="currentColor" strokeWidth="0.95" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

/** Pressed botanical sprig etching for LetterScene watermark */
export function PressedSprigEtching({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" fill="none" className={className} aria-hidden="true">
      <path d="M64 162C60 122 57 76 62 20" stroke="#7e6640" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M61 132C46 124 34 116 26 106" stroke="#7e6640" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M59 102C44 92 34 82 28 70" stroke="#7e6640" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M60 72C48 63 40 53 36 42" stroke="#7e6640" strokeWidth="0.85" strokeLinecap="round" />
      <path d="M61 122C74 114 86 104 94 92" stroke="#7e6640" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M60 92C74 82 84 72 90 60" stroke="#7e6640" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M61 62C72 54 80 44 84 34" stroke="#7e6640" strokeWidth="0.85" strokeLinecap="round" />
      <ellipse cx="62" cy="18" rx="3.2" ry="6.5" fill="#7e6640" opacity="0.28" />
      <ellipse cx="26" cy="105" rx="3" ry="6" transform="rotate(-48 26 105)" fill="#7e6640" opacity="0.22" />
      <ellipse cx="28" cy="70" rx="2.8" ry="5.5" transform="rotate(-42 28 70)" fill="#7e6640" opacity="0.22" />
      <ellipse cx="94" cy="91" rx="3" ry="6" transform="rotate(44 94 91)" fill="#7e6640" opacity="0.22" />
      <ellipse cx="90" cy="60" rx="2.8" ry="5.5" transform="rotate(40 90 60)" fill="#7e6640" opacity="0.22" />
      <ellipse cx="36" cy="42" rx="2.4" ry="4.8" transform="rotate(-34 36 42)" fill="#7e6640" opacity="0.2" />
      <ellipse cx="84" cy="34" rx="2.4" ry="4.8" transform="rotate(34 84 34)" fill="#7e6640" opacity="0.2" />
    </svg>
  );
}

/** Tilted antique ex-libris circular ink stamp */
export function LibraryStamp({
  labelTop = 'KEPT QUIETLY',
  labelMid = '12 · 31',
  labelBot = 'FOR 2027',
}) {
  return (
    <svg
      viewBox="0 0 112 112"
      width="92"
      height="92"
      className="library-ink-stamp"
      aria-hidden="true"
    >
      <circle cx="56" cy="56" r="48" fill="none" stroke="#6f2f40" strokeWidth="1.2" opacity="0.52" strokeDasharray="3 1.5" />
      <circle cx="56" cy="56" r="42" fill="none" stroke="#6f2f40" strokeWidth="0.7" opacity="0.42" />
      <text x="56" y="36" textAnchor="middle" fill="#6f2f40" fontSize="6.8" letterSpacing="2" fontFamily="Georgia, serif" opacity="0.62">
        {labelTop}
      </text>
      <text x="56" y="61" textAnchor="middle" fill="#6f2f40" fontSize="14.5" fontStyle="italic" fontFamily="Georgia, serif" opacity="0.7">
        {labelMid}
      </text>
      <text x="56" y="80" textAnchor="middle" fill="#6f2f40" fontSize="7" letterSpacing="2.2" fontFamily="Georgia, serif" opacity="0.62">
        {labelBot}
      </text>
      <path d="M28 45H84M28 69H84" stroke="#6f2f40" strokeWidth="0.6" opacity="0.34" />
    </svg>
  );
}
