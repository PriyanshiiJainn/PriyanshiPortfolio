import { Hero } from "@/components/sections/Hero";
import { About, Achievements } from "@/components/sections/About";
import { Connect } from "@/components/sections/Connect";
import { Experience, Volunteering } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Closing } from "@/components/sections/Closing";
import { BookingProvider } from "@/components/ui/Booking";

export default function Home() {
  return (
    <BookingProvider>
      <main className="mx-auto max-w-[860px] border border-line bg-surface">
        <Hero />
        <About />
        <Connect />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Volunteering />
        <Closing />
      </main>
    </BookingProvider>
  );
}
