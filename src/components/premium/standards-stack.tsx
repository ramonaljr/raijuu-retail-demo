"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { KAEVA_STANDARDS, MEDIA } from "@/lib/kaeva-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const LOOKS = [
  {
    image: MEDIA.prodTailored,
    alt: "Woman in a dark tailored suit against a pale brick wall",
    position: "object-[50%_12%]",
    tone: "bg-oatmeal-warm text-noir",
  },
  {
    image: MEDIA.prodKnit,
    alt: "Cream ribbed knit pulled over the head",
    position: "object-center",
    tone: "bg-noir text-linen",
  },
  {
    image: MEDIA.fabricRolls,
    alt: "Folded wool and corduroy in rust, olive and cream",
    position: "object-center",
    tone: "bg-cognac text-linen",
  },
  {
    image: MEDIA.lookbook1,
    alt: "Woman in a camel trench coat looking out to sea",
    position: "object-[50%_40%]",
    tone: "bg-canvas text-noir",
  },
] as const;

type Standard = (typeof KAEVA_STANDARDS)[number];

function StandardCard({
  item,
  index,
  progress,
  reduced,
}: {
  item: Standard;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const look = LOOKS[index];
  const last = KAEVA_STANDARDS.length - 1;
  // Each card settles back a little as the later ones slide over it.
  const scale = useTransform(
    progress,
    [index / last, 1],
    [1, 1 - (last - index) * 0.035]
  );
  return (
    <li
      className={reduced ? "" : "sticky"}
      style={{ top: `calc(5.5rem + ${index * 14}px)` }}
    >
      <motion.article
        style={reduced ? undefined : { scale, transformOrigin: "50% 0%" }}
        className={`grid overflow-hidden rounded-[28px] md:h-[min(560px,72svh)] md:grid-cols-2 ${look.tone}`}
      >
        <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
          <h3 className="max-w-[11ch] text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[1] tracking-[-0.04em]">
            {item.title}
          </h3>
          <p className="max-w-sm text-[15px] leading-relaxed sm:text-[17px]">
            {item.description}
          </p>
        </div>
        <img
          src={look.image}
          alt={look.alt}
          loading="lazy"
          className={`h-[300px] w-full object-cover md:h-full md:min-h-0 ${look.position}`}
        />
      </motion.article>
    </li>
  );
}

/**
 * The four Kaeva standards as full cards that stack while you scroll.
 * Structure after "Stacking Cards" on 21st.dev
 * (https://21st.dev/@vora-aryan/components/prestige-stacking-cards),
 * written here.
 */
export function StandardsStack() {
  const reduced = useSafeReducedMotion();
  const listRef = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 88px", "end end"],
  });

  return (
    <ol ref={listRef} className="mt-10 space-y-6 sm:mt-14 md:space-y-10">
      {KAEVA_STANDARDS.map((item, index) => (
        <StandardCard
          key={item.id}
          item={item}
          index={index}
          progress={scrollYProgress}
          reduced={reduced}
        />
      ))}
    </ol>
  );
}
