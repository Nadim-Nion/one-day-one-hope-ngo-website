import { programs } from "../data";
import { Award, Trophy } from "lucide-react";
export const Recognition = () => (
  <section
    className="wrap space grid lg:grid-cols-[2fr_3fr] gap-10"
    id="Recognition"
  >
    <div>
      <small>Recognition</small>
      <h2>
        Certificates
        <br />& awards
      </h2>
    </div>
    <div>
      {[
        ...programs.map((p) => p.award).filter(Boolean),
        "One Day One Hope — Best Volunteer Organization Certificate",
      ].map((a, i) => (
        <div className="award" key={a}>
          {i === 4 ? <Trophy /> : <Award />}
          {a}
        </div>
      ))}
    </div>
  </section>
);
