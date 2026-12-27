import { motion } from "framer-motion";
import { programs } from "../data";
export const Highlights = () => (
  <aside className="strip">
    <div className="wrap grid grid-cols-3 text-center gap-2">
      {[
        [programs.length, "Volunteer programs"],
        [programs.filter((p) => p.award).length, "Organizer recognitions"],
        [1, "Organization award"],
      ].map(([number, label], i) => (
        <motion.div
          key={label}
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          transition={{ delay: i * 0.12 }}
          viewport={{ once: true }}
        >
          <b className="block text-4xl mb-2">{number}</b>
          {label}
        </motion.div>
      ))}
    </div>
  </aside>
);
