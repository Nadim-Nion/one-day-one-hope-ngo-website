import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { links } from "../data";
export const Header = () => {
  const [more, expand] = useState(false);
  const root = document.documentElement;
  const [dark, setDark] = useState(root.classList.contains("dark")),
    [open, setOpen] = useState(false),
    [current, setCurrent] = useState("Home");
  useEffect(() => {
    const sections = links.map((n) => document.getElementById(n)!);
    const update = () =>
      setCurrent(
        sections
          .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4)
          .pop()?.id || "Home",
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const toggle = () => {
    setDark(!dark);
    root.classList.toggle("dark", !dark);
    try {
      localStorage.theme = dark ? "light" : "dark";
    } catch {}
  };
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          expand(false);
        }
      }}
    >
      <div className="wrap flex justify-between items-center gap-3">
        <a
          href="#Home"
          className="brand"
          onClick={() => {
            setOpen(false);
            expand(false);
          }}
        >
          <img src="./logo.svg" alt="" />
          One Day
          <br />
          One Hope
        </a>
        <nav className={open ? "open" : ""}>
          {links.map((n) =>
            n === "About" ? (
              <div
                key={n}
                className="relative aboutMenu"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
                }}
              >
                <button
                  aria-expanded={more}
                  className="flex gap-1 items-center"
                  onClick={() => expand(!more)}
                >
                  About <ChevronDown size={15} />
                </button>
                {more && (
                  <div className="dropdown">
                    {[
                      ["About", "About us"],
                      ["Team", "Our team"],
                      ["Locations", "Where we work"],
                      ["Meals", "Food menu"],
                      ["Contact", "Volunteer"],
                    ].map(([id, title]) => (
                      <a
                        key={id}
                        href={"#" + id}
                        onClick={() => {
                          expand(false);
                          setOpen(false);
                        }}
                      >
                        {title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={n}
                href={"#" + n}
                aria-current={current === n ? "location" : undefined}
                onClick={() => {
                  setOpen(false);
                  expand(false);
                }}
              >
                {n}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-4">
          <button
            className="theme"
            aria-label={dark ? "Light mode" : "Dark mode"}
            onClick={toggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            href="https://sanjid-sabab-mahi-portfolio-f91065.netlify.app/"
            // className="btn"
            className="pill"
          >
            The Person Behind
            <ArrowUpRight size={17} />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
