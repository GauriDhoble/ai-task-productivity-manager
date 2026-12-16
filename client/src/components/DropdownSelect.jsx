import { useEffect, useId, useRef, useState } from "react";

export const shouldOpenDropdownUp = (rect, optionCount) => {
  if (!rect) return false;

  const optionHeight = window.matchMedia("(max-width: 600px)").matches ? 44 : 42;
  const menuHeight = Math.min(
    320,
    window.innerHeight * 0.5,
    Math.max(50, optionCount * optionHeight + 14),
  );
  const spaceBelow = window.innerHeight - rect.bottom;
  return spaceBelow < menuHeight && rect.top > spaceBelow;
};

export default function DropdownSelect({
  label,
  prefix = "",
  options,
  value,
  onChange,
  icon,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const containerRef = useRef(null);
  const menuId = useId();
  const selected = options.find((option) => option.value === value) || options[0];

  const toggleMenu = () => {
    if (open) {
      setOpen(false);
      return;
    }

    const trigger = containerRef.current?.querySelector(".dropdown-trigger");
    const rect = trigger?.getBoundingClientRect();
    setOpenUp(shouldOpenDropdownUp(rect, options.length));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        containerRef.current?.querySelector(".dropdown-trigger")?.focus();
      }
    };
    const repositionOnResize = () => {
      const rect = containerRef.current?.querySelector(".dropdown-trigger")?.getBoundingClientRect();
      setOpenUp(shouldOpenDropdownUp(rect, options.length));
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", repositionOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", repositionOnResize);
    };
  }, [open, options.length]);

  return (
    <div className={`dropdown-select ${className}`.trim()} ref={containerRef}>
      <button
        type="button"
        className={`dropdown-trigger${open ? " is-open" : ""}`}
        aria-label={`${label}: ${selected.label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={toggleMenu}
      >
        <span className="dropdown-current">
          {prefix ? `${prefix}: ` : ""}
          {selected.label}
        </span>
        <svg className="dropdown-arrow" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className={`dropdown-menu${openUp ? " opens-up" : ""}`} id={menuId} role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              type="button"
              className="dropdown-option"
              role="option"
              aria-selected={value === option.value}
              key={option.value || "__all"}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
                containerRef.current?.querySelector(".dropdown-trigger")?.focus();
              }}
            >
              {icon === "folder" && (
                <svg className="dropdown-folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7.5h7l2 2H21v9.5H3z" />
                  <path d="M3 7.5V5h7l2 2" />
                </svg>
              )}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
