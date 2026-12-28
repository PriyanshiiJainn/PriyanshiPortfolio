import { Header } from "@/components/sections/Header";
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
      <div className="mx-auto max-w-[680px]">
        <Header />
        <main>
          <Hero />
          <About />
          <div className="mt-16 flex flex-col gap-16">
            <Experience />
            <Projects />
            <Skills />
            <Achievements />
            <Volunteering />
            <Connect />
            <Closing />
          </div>
        </main>
      </div>
    </BookingProvider>
  );
}
