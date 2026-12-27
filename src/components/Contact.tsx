import { useState } from "react";
import { founder, programs } from "../data";
export const Contact = ({ plan }: { plan: string }) => {
  const [name, who] = useState(""),
    [place, where] = useState(""),
    [interest, change] = useState(plan ? "Charity Drives" : "Volunteer"),
    [msg, set] = useState(plan),
    [result, show] = useState("");
  const draft =
    "Hello Sanjid, I’m " +
    name +
    " from " +
    place +
    ". I’m interested in " +
    interest +
    " with One Day One Hope. " +
    msg;
  return (
    <section
      className="wrap space grid lg:grid-cols-2 gap-10 items-center"
      id="Contact"
    >
      <div>
        <small>Get involved</small>
        <h2>Give a day of your time</h2>
        <p>
          Volunteer for a day, become a regular helper, organize a fundraiser or
          offer meals. Write a short introduction, copy it and use Sanjid’s
          portfolio to get in touch.
        </p>
        <a className="pill" href={founder} target="_blank" rel="noreferrer">
          The person behind ↗
        </a>
      </div>
      <form
        className="box"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await navigator.clipboard.writeText(draft);
            show("Copied. Share your message through Sanjid’s portfolio.");
          } catch {
            show("Select and copy the message below.");
          }
        }}
        onChange={() => show("")}
      >
        <label>
          Name
          <input required value={name} onChange={(e) => who(e.target.value)} />
        </label>
        <label>
          Town or district
          <input
            required
            value={place}
            onChange={(e) => where(e.target.value)}
          />
        </label>
        <label>
          Interest
          <select value={interest} onChange={(e) => change(e.target.value)}>
            {[
              "Volunteer",
              "Regular membership",
              "Fundraising",
              "General inquiry",
              ...programs.map((p) => p.title),
            ].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea
            required
            value={msg}
            onChange={(e) => set(e.target.value)}
            placeholder="When are you available?"
          />
        </label>
        <button className="pill">Copy introduction</button>
        <div role="status" className="mt-3">
          {result}
        </div>
        {result && <p>{draft}</p>}
        <span className="text-sm">Nothing is submitted or stored here.</span>
      </form>
    </section>
  );
};
