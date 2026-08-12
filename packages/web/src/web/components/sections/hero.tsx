import { motion } from "motion/react";
import { useEffect, useState } from "react";

const NAME = "Vibhu";

/** Opening screen: greeting, her name typed out letter by letter, scroll cue. */
export function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTyped(NAME.slice(0, i));
      if (i >= NAME.length) window.clearInterval(timer);
    }, 190);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="font-hand text-2xl text-primary sm:text-3xl"
      >
        hey, ye page sirf tumhare liye banaya hai
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="font-display mt-4 text-[19vw] leading-[0.92] font-semibold tracking-tight sm:text-[14vw] lg:text-[11rem]"
      >
        {typed}
        <span className="caret text-primary">|</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="mt-2 flex items-center gap-3 text-primary/70"
      >
        <span className="h-px w-12 bg-primary/40" />
        <svg viewBox="0 0 24 24" className="size-4 fill-primary">
          <path d="M12 21s-7.5-4.7-9.4-9.2C1.2 8.3 3 5 6.2 5c2 0 3.3 1.1 4.1 2.3l.9 1.3.9-1.3C12.9 6.1 14.2 5 16.2 5c3.2 0 5 3.3 3.6 6.8C19 16.3 12 21 12 21z" />
        </svg>
        <span className="h-px w-12 bg-primary/40" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="text-muted-foreground mt-6 max-w-md text-base leading-relaxed sm:text-lg"
      >
        Koi occasion nahi hai. Bas mann kiya ki tumhe yaad dila doon ki tum kitni special ho.
      </motion.p>

      <motion.a
        href="#reasons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="float-soft text-muted-foreground absolute bottom-10 flex flex-col items-center gap-2 text-xs tracking-[0.3em] uppercase"
      >
        scroll
        <svg viewBox="0 0 24 24" className="size-5 stroke-primary" fill="none" strokeWidth="1.5">
          <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" />
        </svg>
      </motion.a>
    </section>
  );
}
