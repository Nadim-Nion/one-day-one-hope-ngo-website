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
    <div id="Volunteer">
      <section
        className="wrap space grid lg:grid-cols-2 gap-10 items-center"
        id="Contact"
      >
        <div>
          <small>Get involved</small>
          <h2>Give a day of your time</h2>
          <p>
            Join One Day One Hope by volunteering for a day, becoming a regular
            volunteer, organizing a fundraiser, or contributing meals to those
            in need.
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
            <input
              required
              value={name}
              onChange={(e) => who(e.target.value)}
            />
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
    </div>
  );
};

// import { useState, type FormEvent } from "react";
// import { founder, programs } from "../data";
// import { CheckCircle2, Loader2, Send } from "lucide-react";

// type FormStatus = "idle" | "submitting" | "success" | "error";

// const API_URL = "https://api.web3forms.com/submit";

// const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

// const interests = [
//   ...new Set([
//     "Volunteer",
//     "Regular membership",
//     "Fundraising",
//     "General inquiry",
//     "Charity Drives",
//     ...programs.map((program) => program.title),
//   ]),
// ];

// export const Contact = ({ plan }: { plan: string }) => {
//   const [status, setStatus] = useState<FormStatus>("idle");

//   const isSubmitting = status === "submitting";

//   const handleSubmit = async (
//     event: FormEvent<HTMLFormElement>,
//   ) => {
//     event.preventDefault();

//     if (isSubmitting) return;

//     const form = event.currentTarget;

//     setStatus("submitting");

//     try {
//       if (!ACCESS_KEY) {
//         throw new Error("Web3Forms access key is missing.");
//       }

//       const formData = new FormData(form);

//       formData.append("access_key", ACCESS_KEY);

//       formData.append(
//         "subject",
//         "New Volunteer Application | One Day One Hope",
//       );

//       formData.append(
//         "from_name",
//         "One Day One Hope",
//       );

//       const response = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           Accept: "application/json",
//         },
//         body: formData,
//       });

//       const result = await response.json();

//       if (!response.ok || result.success !== true) {
//         throw new Error(
//           result.message || "Form submission failed.",
//         );
//       }

//       form.reset();
//       setStatus("success");
//     } catch (error) {
//       console.error("Volunteer submission error:", error);
//       setStatus("error");
//     }
//   };

//   return (
//     <div id="Volunteer">
//       <section
//         id="Contact"
//         className="wrap space grid lg:grid-cols-2 gap-10 items-center"
//       >
//         {/* Contact information */}
//         <div>
//           <small>Get involved</small>

//           <h2>Give a day of your time</h2>

//           <p>
//             Join our community of volunteers. Whether you can
//             spare a day, support a fundraiser or contribute to
//             a local initiative, we would love to hear from you.
//           </p>

//           <a
//             className="pill"
//             href={founder}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Meet our founder ↗
//           </a>
//         </div>

//         {/* Volunteer application */}
//         <form
//           className="box"
//           onSubmit={handleSubmit}
//           onChange={() => {
//             if (!isSubmitting) {
//               setStatus("idle");
//             }
//           }}
//         >
//           {/* Spam protection */}
//           <input
//             // type="checkbox"
//             name="botcheck"
//             className="hidden"
//             tabIndex={-1}
//             autoComplete="off"
//             aria-hidden="true"
//           />

//           <label>
//             Full name
//             <input
//               type="text"
//               name="name"
//               placeholder="Enter your full name"
//               autoComplete="name"
//               minLength={2}
//               maxLength={100}
//               required
//             />
//           </label>

//           <label>
//             Email address
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email address"
//               autoComplete="email"
//               required
//             />
//           </label>

//           <label>
//             Phone number (optional)
//             <input
//               type="tel"
//               name="phone"
//               placeholder="+880 1XXXXXXXXX"
//               autoComplete="tel"
//               maxLength={20}
//             />
//           </label>

//           <label>
//             Town or district
//             <input
//               type="text"
//               name="location"
//               placeholder="Enter your district"
//               autoComplete="address-level2"
//               required
//             />
//           </label>

//           <label>
//             Area of interest
//             <select
//               name="interest"
//               defaultValue={
//                 plan ? "Charity Drives" : "Volunteer"
//               }
//               required
//             >
//               {interests.map((interest) => (
//                 <option key={interest} value={interest}>
//                   {interest}
//                 </option>
//               ))}
//             </select>
//           </label>

//           <label>
//             Message
//             <textarea
//               name="message"
//               defaultValue={plan}
//               placeholder="Tell us about yourself and your availability."
//               rows={5}
//               maxLength={2000}
//               required
//             />
//           </label>

//           {/* Submit button */}
//           <button
//             type="submit"
//             className="pill submit-button"
//             disabled={isSubmitting}
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2
//                   size={18}
//                   className="animate-spin"
//                   aria-hidden="true"
//                 />
//                 Submitting...
//               </>
//             ) : (
//               <>
//                 Submit Application
//                 <Send size={18} aria-hidden="true" />
//               </>
//             )}
//           </button>

//           {/* Submission feedback */}
//           <div role="status" aria-live="polite">
//             {status === "success" && (
//               <div className="form-feedback form-success">
//                 <CheckCircle2
//                   size={24}
//                   aria-hidden="true"
//                 />

//                 <div>
//                   <strong>Application submitted!</strong>

//                   <p>
//                     Thank you for joining our mission.
//                     We appreciate your interest in
//                     One Day One Hope.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {status === "error" && (
//               <div className="form-feedback form-error">
//                 <p>
//                   We couldn't confirm your submission.
//                   Your information is still here.
//                 </p>

//                 <button
//                   type="submit"
//                   className="retry-button"
//                 >
//                   Try again
//                 </button>
//               </div>
//             )}
//           </div>

//           <span className="text-sm">
//             Your information will be processed through
//             Web3Forms to help us respond to your application.
//           </span>
//         </form>
//       </section>
//     </div>
//   );
// };
