"use client";

import Link from "next/link";
import { useState } from "react";
import { Clock3, Mail, Menu, Phone, X } from "lucide-react";
import { business } from "@/lib/business";
import { Logo } from "@/components/site";

const navItems = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }];
const tel = `tel:${business.phone.replaceAll(" ", "")}`;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-group"><a href={tel}><Phone size={13} /> {business.phone}</a><a className="topbar-email" href={`mailto:${business.email}`}><Mail size={13} /> {business.email}</a></div>
          <span className="topbar-group topbar-hours"><Clock3 size={13} /> By appointment · Rupnagar, Punjab</span>
        </div>
      </div>
      <div className="navbar">
        <div className="container header-inner">
          <Logo />
          <nav className={`nav ${open ? "nav-open" : ""}`} aria-label="Primary navigation">{navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>
          <div className="header-actions">
            <a className="button button-small button-outline" href={tel}>Call now</a>
            <Link className="button button-small button-solid" href="/contact">Book a reading</Link>
            <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </div>
    </header>
  );
}
