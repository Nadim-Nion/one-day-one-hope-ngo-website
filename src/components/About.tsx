import { programs, photos } from "../data";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
export const About = () => (
  <section id="About" className="tint">
    <motion.div
      className="wrap space grid lg:grid-cols-2 gap-12 items-center"
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
    >
      <img
        src={photos[1][0]}
        alt={photos[1][1]}
        className="rounded-[2rem] w-full aspect-square object-cover"
        loading="lazy"
      />
      <div>
        <small>Our story</small>
        <h2>What can we do in a day?</h2>
        <p>
          One Day One Hope starts with that question. In Bangladesh, a day of
          volunteering can mean serving lunch, caring for a stretch of beach or
          helping a student start a school project.
        </p>
        <p>
          Our mission is to make volunteering accessible to anyone with a day to
          give. We want children to have a place to learn and neighbors to have
          a say in how their community is cared for.
        </p>
        {programs.map((p) => (
          <details name="actions" key={p.title}>
            <summary>
              {p.title}
              <Plus />
            </summary>
            <p>{p.action}</p>
          </details>
        ))}
      </div>
    </motion.div>
  </section>
);
