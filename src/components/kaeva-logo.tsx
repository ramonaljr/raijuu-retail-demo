interface KaevaLogoProps {
  tone?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Tracked uppercase K A E V A editorial wordmark inspired by quiet-luxury fashion houses.
 * Subtle burnt-terracotta period accents the brand mark without visual noise.
 */
export function KaevaLogo({
  tone = "dark",
  showSubtitle = false,
  className = "",
}: KaevaLogoProps) {
  const isLight = tone === "light";

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`inline-flex items-baseline gap-0.5 text-[17px] font-semibold uppercase tracking-[0.42em] sm:text-[18px] ${
          isLight ? "text-linen" : "text-noir"
        }`}
      >
        <span>KAEVA</span>
        <span
          className="inline-block h-1.5 w-1.5 -translate-x-0.5 rounded-full bg-rust"
          aria-hidden="true"
        />
      </span>
      {showSubtitle ? (
        <span
          className={`mt-2 font-mono text-[10px] uppercase tracking-[0.22em] ${
            isLight ? "text-muted-inverse" : "text-muted-ink"
          }`}
        >
          Atelier · SoHo &amp; Copenhagen
        </span>
      ) : null}
    </span>
  );
}
