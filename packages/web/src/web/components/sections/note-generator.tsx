import { RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNotes } from "../../queries/notes";

/** Pulls a random sweet note and reveals it with a typewriter effect. */
export function NoteGenerator() {
  const { data, isLoading } = useNotes();
  const notes = data?.notes ?? [];
  const [note, setNote] = useState("");
  const [typed, setTyped] = useState("");
  const lastIndex = useRef(-1);

  const pick = useCallback(() => {
    if (notes.length === 0) return;
    let next = lastIndex.current;
    while (next === lastIndex.current && notes.length > 1) {
      next = Math.floor(Math.random() * notes.length);
    }
    lastIndex.current = next;
    setNote(notes[next] as string);
  }, [notes]);

  useEffect(() => {
    if (notes.length > 0 && note === "") pick();
  }, [notes.length, note, pick]);

  useEffect(() => {
    if (!note) return;
    setTyped("");
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTyped(note.slice(0, i));
      if (i >= note.length) window.clearInterval(timer);
    }, 26);
    return () => window.clearInterval(timer);
  }, [note]);

  return (
    <section className="relative z-10 px-6 py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-hand text-primary text-2xl">ek chhoti si baat</p>
        <h2 className="font-display mt-1 text-4xl font-semibold sm:text-5xl">
          jo main roz sochta hoon
        </h2>

        <div className="border-primary/15 relative mt-10 min-h-52 rounded-[2rem] border bg-white/75 px-7 py-12 shadow-[0_26px_60px_-34px_rgba(122,45,70,0.6)] backdrop-blur-sm">
          <span className="font-display text-primary/25 absolute top-3 left-6 text-7xl leading-none select-none">
            “
          </span>
          <p className="font-hand relative text-3xl leading-snug sm:text-4xl">
            {isLoading ? "likh raha hoon..." : typed}
            <span className="caret text-primary/60">|</span>
          </p>
          <span className="font-display text-primary/25 absolute right-6 bottom-1 text-7xl leading-none select-none">
            ”
          </span>
        </div>

        <button
          type="button"
          onClick={pick}
          disabled={notes.length === 0}
          className="bg-primary text-primary-foreground mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium tracking-wide transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-14px_rgba(217,72,110,0.8)] active:translate-y-0 disabled:opacity-50"
        >
          <RefreshCw className="size-4" strokeWidth={1.8} />
          ek aur note
        </button>
      </motion.div>
    </section>
  );
}
