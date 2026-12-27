import { Highlights } from "./components/Highlights";
import { News } from "./components/News";
import { Contact } from "./components/Contact";
import { Team } from "./components/Team";
import { Planner } from "./components/Planner";
import { Story } from "./components/Story";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { programs } from "./data";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Programs } from "./components/Programs";
import { Gallery } from "./components/Gallery";
import { Recognition } from "./components/Recognition";
import { Dialog } from "./components/Dialog";
import { Footer } from "./components/Footer";
export const App = () => {
  const [index, set] = useState<number | null>(null);
  const [play, toggle] = useState(false),
    [plan, setPlan] = useState("");
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero watch={() => toggle(true)} />
        <Programs pick={set} />
        <About />
        <Highlights />
        <Team />
        <Planner
          choose={(text) => {
            setPlan(text);
            document.getElementById("Contact")?.scrollIntoView();
          }}
        />
        <Recognition />
        <News />
        <Gallery pick={(i) => set(programs.length + i)} />
        <Contact key={plan} plan={plan} />
      </main>
      {play && <Story close={() => toggle(false)} />}
      <Footer />
      {index !== null && <Dialog index={index} set={set} />}
    </MotionConfig>
  );
};
