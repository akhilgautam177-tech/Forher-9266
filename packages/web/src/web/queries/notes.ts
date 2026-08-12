import { useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

/** All sweet notes — used by the note generator so re-rolls feel instant. */
export function useNotes() {
  return useQuery({
    ...orpc.notes.list.queryOptions(),
    staleTime: Infinity,
  });
}
