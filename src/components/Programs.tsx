import { programs } from "../data";
import { ArrowUpRight } from "lucide-react";
export const Programs = ({ pick }: { pick: (i: number) => void }) => (
  <section
    className="wrap grid grid-cols-2 lg:grid-cols-5 pillars"
    id="Programs"
    aria-label="Programs"
  >
    {programs.map(({ icon: Icon, title, intro }, i) => (
      <button key={title} onClick={() => pick(i)}>
        <span>
          <Icon />
        </span>
        <div>
          <h3>{title}</h3>
          {intro}
        </div>
        <ArrowUpRight size={16} />
      </button>
    ))}
  </section>
);
