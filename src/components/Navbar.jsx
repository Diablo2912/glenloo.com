import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import "./Navbar.css";

const LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "/resume/GlenLoo_Resume.pdf" },
];

const RESUME = { label: "test", href: "/resume/GlenLoo_Resume.pdf" };

export default function Navbar() {
  const [activeIdx, setActiveIdx] = useState(null);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    ready: false,
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");

    if (saved) {
      return saved === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const linkRefs = useRef([]);
  const trackRef = useRef(null);
  const clickLock = useRef(false);
  const clickLockTimeout = useRef(null);

  // Scrolls to a section by id without touching the URL.
  // No hash is appended to the browser URL.
  const scrollToSection = (idx, href) => {
    clickLock.current = true;
    setActiveIdx(idx);

    clearTimeout(clickLockTimeout.current);

    clickLockTimeout.current = setTimeout(() => {
      clickLock.current = false;
    }, 1000);

    const id = href.slice(1);

    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  // Scroll back to the top without changing the URL.
  const scrollToTop = () => {
    clickLock.current = true;
    setActiveIdx(null);

    clearTimeout(clickLockTimeout.current);

    clickLockTimeout.current = setTimeout(() => {
      clickLock.current = false;
    }, 1000);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Position the sliding underline under the active/hovered link.
  const measure = (idx) => {
    const el = idx != null ? linkRefs.current[idx] : null;
    const track = trackRef.current;

    if (!el || !track) {
      setIndicator((prev) => ({
        ...prev,
        ready: false,
      }));

      return;
    }

    const elRect = el.getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();

    setIndicator({
      left: elRect.left - trackRect.left,
      width: elRect.width,
      ready: true,
    });
  };

  useEffect(() => {
    measure(hoverIdx ?? activeIdx);

    const onResize = () => {
      measure(hoverIdx ?? activeIdx);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverIdx, activeIdx]);

  // Apply/remove the .dark class on <html>
  // and persist the theme choice.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Scrollspy:
  // Highlight whichever section is currently in view.
  useEffect(() => {
    const sectionEls = LINKS
      .filter((link) => link.href.startsWith("#"))
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (!sectionEls.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // Ignore intersection updates while a click
        // has triggered a smooth scroll.
        if (clickLock.current) {
          return;
        }

        // Among sections currently intersecting the
        // navbar's visible band, pick the one closest
        // to the top of that band.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top -
              b.boundingClientRect.top
          );

        if (visible.length > 0) {
          const topId = visible[0].target.id;

          const idx = LINKS.findIndex(
            (link) => link.href === `#${topId}`
          );

          if (idx !== -1) {
            setActiveIdx(idx);
          }
        } else {
          setActiveIdx(null);
        }
      },
      {
        // Treat a section as current once it enters
        // this band below the navbar.
        rootMargin: "-72px 0px -60% 0px",
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      clearTimeout(clickLockTimeout.current);
    };
  }, []);

  return (
    <header className="nb-header">
      <div className="nb-container">
        <div className="nb-row">

          {/* Wordmark */}
          <a
            href="#"
            className="nb-brand"
            aria-label="Home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <span className="nb-brand-name">
              Glen Loo
            </span>
          </a>

          {/* Desktop nav with sliding indicator */}
          <nav
            ref={trackRef}
            className="nb-nav"
            onMouseLeave={() => setHoverIdx(null)}
          >
            {LINKS.map((link, idx) => {
              const isHash = link.href.startsWith("#");

              return (
                <a
                  key={link.label}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={link.href}
                  target={
                    isHash ? undefined : "_blank"
                  }
                  rel={
                    isHash
                      ? undefined
                      : "noopener noreferrer"
                  }
                  onMouseEnter={() =>
                    setHoverIdx(idx)
                  }
                  onClick={(e) => {
                    if (isHash) {
                      e.preventDefault();
                      scrollToSection(
                        idx,
                        link.href
                      );
                    }
                  }}
                  className={`nb-link ${
                    idx === activeIdx
                      ? "nb-link-active"
                      : ""
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Sliding underline */}
            <span
              className="nb-indicator"
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
          </nav>

          {/* Right-side actions */}
          <div className="nb-actions">

            {/* Dark mode toggle */}
            <button
              type="button"
              onClick={() =>
                setDarkMode((prev) => !prev)
              }
              className="nb-theme-toggle"
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {darkMode ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={
                mobileOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={mobileOpen}
              onClick={() =>
                setMobileOpen((v) => !v)
              }
              className="nb-toggle"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`nb-mobile-panel ${
          mobileOpen
            ? "nb-mobile-open"
            : ""
        }`}
      >
        <nav className="nb-mobile-nav">

          {LINKS.map((link, idx) => {
            const isHash =
              link.href.startsWith("#");

            return (
              <a
                key={link.label}
                href={link.href}
                target={
                  isHash ? undefined : "_blank"
                }
                rel={
                  isHash
                    ? undefined
                    : "noopener noreferrer"
                }
                onClick={(e) => {
                  if (isHash) {
                    e.preventDefault();

                    scrollToSection(
                      idx,
                      link.href
                    );
                  }

                  setMobileOpen(false);
                }}
                className={`nb-mobile-link ${
                  idx === activeIdx
                    ? "nb-mobile-link-active"
                    : ""
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Mobile Resume CTA */}
          {/* <a
            href="/resume/GlenLoo_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              setMobileOpen(false)
            }
            className="nb-mobile-cta"
          >
            Resume
            <ArrowUpRight size={14} />
          </a> */}

        </nav>
      </div>
    </header>
  );
}
