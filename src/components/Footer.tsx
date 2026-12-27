import { founder } from "../data";
export const Footer = () => (
  <footer>
    <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <a href="#Home" className="brand">
          <img src="./logo.svg" alt="" />
          One Day
          <br />
          One Hope
        </a>
        <br />
        Bangladesh
      </div>
      <div>
        <b>Organization</b>
        <a href="#About">Our mission</a>
        <a href="#Team">Our team</a>
        <a href="#Locations">Where we work</a>
      </div>
      <div>
        <b>Get involved</b>
        <a href="#Contact">Join as a volunteer</a>
        <a href="#Meals">Plan a meal</a>
        <a href="#Contact">Fundraise or become a member</a>
      </div>
      <div>
        <b>Connect</b>
        <a href={founder} target="_blank" rel="noreferrer">
          Sanjid Sabab Mahi ↗
        </a>
        <a href="#News">News & stories</a>
        <a href="#Home">Back to top ↑</a>
      </div>
    </div>
    <div className="wrap mt-10 pt-6 border-t border-white/25 text-sm">
      <details>
        <summary>Privacy & terms of use</summary>The theme preference is saved
        in your browser. The contact form only copies text to your clipboard. No
        payment or application is processed. Meal estimates are for planning
        only. Images illustrate the programs and are AI-generated.
      </details>
      © One Day One Hope
    </div>
  </footer>
);
