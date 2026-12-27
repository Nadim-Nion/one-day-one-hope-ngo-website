import { founder } from "../data";
export const Team = () => (
  <section className="wrap space grid md:grid-cols-2 gap-10" id="Team">
    <div>
      <small>Our team</small>
      <h2>Sanjid Sabab Mahi</h2>
      <p>
        Meet the person behind One Day One Hope and explore his other projects.
      </p>
      <a className="pill" href={founder} target="_blank" rel="noreferrer">
        The person behind ↗
      </a>
    </div>
    <div id="Locations">
      <small>Where we work</small>
      <h2>Bangladesh</h2>
      <p>
        Our coastal restoration work focuses on Cox’s Bazar beach. For other
        activities, ask the team about a school or community near you.
      </p>
      <a
        className="underline"
        target="_blank"
        rel="noreferrer"
        href="https://www.google.com/maps/search/?api=1&query=Cox%27s+Bazar+Beach+Bangladesh"
      >
        View Cox’s Bazar beach on the map ↗
      </a>
    </div>
  </section>
);
