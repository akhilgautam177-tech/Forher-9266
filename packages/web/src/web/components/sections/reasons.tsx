import { Coffee, Flame, Heart, Home, Laugh, Moon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Reason {
  Icon: typeof Heart;
  front: string;
  back: string;
}

const REASONS: Reason[] = [
  {
    Icon: Laugh,
    front: "Tumhari hansi",
    back: "Jab tum hansti ho, mera sabse bekaar din bhi acha ho jata hai. Sach mein.",
  },
  {
    Icon: Coffee,
    front: "Tumhari baatein",
    back: "Tumse ghanton baat karke bhi lagta hai abhi to shuru kiya tha.",
  },
  {
    Icon: Moon,
    front: "Tumhara sabar",
    back: "Meri bakwaas, mere mood swings — sab tum bina complaint ke sun leti ho.",
  },
  {
    Icon: Heart,
    front: "Tumhara dil",
    back: "Tum logon ka itna dhyaan rakhti ho ki koi seekh le tumse. Wahi sabse sundar cheez hai.",
  },
  {
    Icon: Flame,
    front: "Tumhari himmat",
    back: "Tum darr ke saath bhi aage badhti ho. Main tumhe silently proudly dekhta rehta hoon.",
  },
  {
    Icon: Home,
    front: "Tumhari presence",
    back: "Tum jahan ho, wahan sab kuch thoda halka aur thoda ghar jaisa lagta hai.",
  },
];

/** Six flip cards — tap to reveal why she's the favourite. */
export function Reasons() {
  const [flipped, setFlipped] = useState<number[]>([]);

  function toggle(index: number) {
    setFlipped((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  }

  return (
    <section id="reasons" className="relative z-10 mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <p className="font-hand text-primary text-2xl">6 chhoti wajah</p>
        <h2 className="font-display stroke-underline mt-1 inline-block text-4xl font-semibold sm:text-5xl">
          tum meri favourite kyun ho
        </h2>
        <p className="text-muted-foreground mt-4 text-sm">card pe tap karo ♡</p>
      </motion.div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((reason, i) => {
          const isFlipped = flipped.includes(i);
          return (
            <motion.button
              key={reason.front}
              type="button"
              onClick={() => toggle(i)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.09 }}
              className="h-56 [perspective:1200px]"
              aria-label={reason.front}
            >
              <div
                className="relative size-full transition-transform duration-700 [transform-style:preserve-3d]"
                style={{ transform: isFlipped ? "rotateY(180deg)" : undefined }}
              >
                <div className="border-border/80 absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border bg-white/70 px-6 shadow-[0_18px_40px_-28px_rgba(122,45,70,0.55)] backdrop-blur-sm [backface-visibility:hidden]">
                  <reason.Icon className="text-primary size-9" strokeWidth={1.4} />
                  <span className="font-display text-2xl font-semibold">{reason.front}</span>
                  <span className="text-muted-foreground text-[11px] tracking-[0.25em] uppercase">
                    tap
                  </span>
                </div>
                <div className="bg-primary text-primary-foreground absolute inset-0 flex items-center justify-center rounded-3xl px-6 text-center shadow-[0_18px_40px_-24px_rgba(122,45,70,0.7)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="font-hand text-2xl leading-snug">{reason.back}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
