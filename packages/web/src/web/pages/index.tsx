import { Hearts } from "../components/hearts";
import { Petals } from "../components/petals";
import { Hero } from "../components/sections/hero";
import { Letter } from "../components/sections/letter";
import { NoteGenerator } from "../components/sections/note-generator";
import { Reasons } from "../components/sections/reasons";

function Index() {
  return (
    <main className="bg-mesh grain relative min-h-screen">
      <Petals />
      <Hearts />
      <Hero />
      <Reasons />
      <NoteGenerator />
      <Letter />
    </main>
  );
}

export default Index;
