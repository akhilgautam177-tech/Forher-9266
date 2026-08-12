import { motion } from "motion/react";

const LINES = [
  "Vibhu, tumhe ye batane ke liye koi special din nahi chahiye — tum har normal din ko thoda better bana deti ho.",
  "Tum wo insaan ho jinke saamne main filter hata sakta hoon. Jo bolna ho bol dun, jaisa hoon waisa reh sakoon. Ye cheez har kisi ke saath nahi hoti.",
  "Aur agar kabhi tumhe apne aap pe shaq ho — ki tum enough ho ya nahi — to yaad rakho: tum sirf enough nahi ho, tum meri favourite ho.",
];

/** Closing letter with a hand-written signature. */
export function Letter() {
  return (
    <section className="relative z-10 px-6 pt-8 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="border-border/70 mx-auto max-w-2xl rounded-[2rem] border bg-white/70 p-8 shadow-[0_30px_70px_-40px_rgba(122,45,70,0.55)] backdrop-blur-sm sm:p-12"
      >
        <p className="font-hand text-primary text-3xl">Dear Vibhu,</p>
        <div className="mt-6 space-y-5">
          {LINES.map((line) => (
            <p key={line.slice(0, 18)} className="text-[15px] leading-[1.9] sm:text-base">
              {line}
            </p>
          ))}
        </div>
        <div className="border-border/70 mt-8 flex items-end justify-between border-t pt-6">
          <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase">
            bas itna hi ♡
          </p>
          <p className="font-hand text-primary text-3xl">— tumhara</p>
        </div>
      </motion.div>

      <p className="text-muted-foreground/70 mt-10 text-center text-xs">
        screen pe kahin bhi tap karo — dekho kya hota hai
      </p>
    </section>
  );
}
