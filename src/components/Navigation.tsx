import { NavLink } from "react-router-dom";
import { useState } from "react";

const nav = [
  ["/", "Home"], ["/about", "About"], ["/projects", "Projects"],
  ["/cv", "Experience"], ["/contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-inner">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">GP</span><span>Govardhan P</span>
      </NavLink>
      <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav className={open ? "nav-links open" : "nav-links"} id="main-nav" aria-label="Main navigation">
        {nav.map(([href, label]) => <NavLink key={href} to={href} end={href === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
    </div>
  </header>;
}
