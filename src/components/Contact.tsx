// import { useState } from "react";
// import { founder, programs } from "../data";
// import { div } from "framer-motion/client";
// export const Contact = ({ plan }: { plan: string }) => {
//   const [name, who] = useState(""),
//     [place, where] = useState(""),
//     [interest, change] = useState(plan ? "Charity Drives" : "Volunteer"),
//     [msg, set] = useState(plan),
//     [result, show] = useState("");
//   const draft =
//     "Hello Sanjid, I’m " +
//     name +
//     " from " +
//     place +
//     ". I’m interested in " +
//     interest +
//     " with One Day One Hope. " +
//     msg;
//   return (
//    <div id="Volunteer">
//      <section
//       className="wrap space grid lg:grid-cols-2 gap-10 items-center"
//       id="Contact"
//     >
//       <div>
//         <small>Get involved</small>
//         <h2>Give a day of your time</h2>
//         <p>
//           Volunteer for a day, become a regular helper, organize a fundraiser or
//           offer meals. Write a short introduction, copy it and use Sanjid’s
//           portfolio to get in touch.
//         </p>
//         <a className="pill" href={founder} target="_blank" rel="noreferrer">
//           The person behind ↗
//         </a>
//       </div>
//       <form
//         className="box"
//         onSubmit={async (e) => {
//           e.preventDefault();
//           try {
//             await navigator.clipboard.writeText(draft);
//             show("Copied. Share your message through Sanjid’s portfolio.");
//           } catch {
//             show("Select and copy the message below.");
//           }
//         }}
//         onChange={() => show("")}
//       >
//         <label>
//           Name
//           <input required value={name} onChange={(e) => who(e.target.value)} />
//         </label>
//         <label>
//           Town or district
//           <input
//             required
//             value={place}
//             onChange={(e) => where(e.target.value)}
//           />
//         </label>
//         <label>
//           Interest
//           <select value={interest} onChange={(e) => change(e.target.value)}>
//             {[
//               "Volunteer",
//               "Regular membership",
//               "Fundraising",
//               "General inquiry",
//               ...programs.map((p) => p.title),
//             ].map((n) => (
//               <option key={n}>{n}</option>
//             ))}
//           </select>
//         </label>
//         <label>
//           Message
//           <textarea
//             required
//             value={msg}
//             onChange={(e) => set(e.target.value)}
//             placeholder="When are you available?"
//           />
//         </label>
//         <button className="pill">Copy introduction</button>
//         <div role="status" className="mt-3">
//           {result}
//         </div>
//         {result && <p>{draft}</p>}
//         <span className="text-sm">Nothing is submitted or stored here.</span>
//       </form>
//     </section>
//    </div>
//   );
// };


import { useState, type FormEvent } from "react";
import { founder, programs } from "../data";

type FormStatus = "idle" | "submitting" | "success" | "error";

export const Contact = ({ plan }: { plan: string }) => {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (status === "submitting") return;

    setStatus("submitting");

    try {
      const formData = new FormData(form);
      const body = new URLSearchParams();

      formData.forEach((value, key) => {
        body.append(key, String(value));
      });

      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div id="Volunteer">
      <section
        id="Contact"
        className="wrap space grid lg:grid-cols-2 gap-10 items-center"
      >
        <div>
          <small>Get involved</small>

          <h2>Give a day of your time</h2>

          <p>
            Join our community of volunteers. Whether you can
            spare a day, support a fundraiser or contribute to
            a local initiative, we would love to hear from you.
          </p>

          <a
            className="pill"
            href={founder}
            target="_blank"
            rel="noreferrer"
          >
            Meet our founder ↗
          </a>
        </div>

        <form
          name="volunteer"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          className="box"
          onSubmit={handleSubmit}
          onChange={() => {
            if (status !== "submitting") {
              setStatus("idle");
            }
          }}
        >
          <input
            type="hidden"
            name="form-name"
            value="volunteer"
          />

          <p hidden>
            <label>
              Leave this field empty
              <input name="bot-field" />
            </label>
          </p>

          <label>
            Full name
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              placeholder="+880 1XXXXXXXXX"
              autoComplete="tel"
            />
          </label>

          <label>
            Town or district
            <input
              type="text"
              name="location"
              placeholder="Enter your district"
              autoComplete="address-level2"
              required
            />
          </label>

          <label>
            Area of interest
            <select
              name="interest"
              defaultValue={plan ? "Charity Drives" : "Volunteer"}
              required
            >
              {[
                ...new Set([
                  "Volunteer",
                  "Regular membership",
                  "Fundraising",
                  "General inquiry",
                  "Charity Drives",
                  ...programs.map((program) => program.title),
                ]),
              ].map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              defaultValue={plan}
              placeholder="Tell us about yourself and your availability."
              rows={5}
              required
            />
          </label>

          <button
            type="submit"
            className="pill submit-button"
            disabled={status === "submitting"}
          >
            {status === "submitting"
              ? "Submitting..."
              : "Submit Application"}
          </button>

          <div role="status" aria-live="polite">
            {status === "success" && (
              <div className="form-feedback form-success">
                <strong>Thank you for applying!</strong>
                <p>
                  Your application has been submitted successfully.
                  We appreciate your interest in One Day One Hope.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="form-feedback form-error">
                Something went wrong. Please check your connection
                and try again.
              </div>
            )}
          </div>

          <span className="text-sm">
            We will use your information to respond to your
            application.
          </span>
        </form>
      </section>
    </div>
  );
};