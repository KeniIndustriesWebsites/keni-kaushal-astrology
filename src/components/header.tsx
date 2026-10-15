"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { business } from "@/lib/business";
import { Logo } from "@/components/site";

const navItems = [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner"><Logo /><nav className={`nav ${open ? "nav-open" : ""}`} aria-label="Primary navigation">{navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav><div className="header-actions"><a className="phone-link" href={`tel:${business.phone.replaceAll(" ", "")}`}><Phone size={15} /> {business.phone}</a><Link className="button button-small button-dark" href="/contact">Book a reading <ArrowUpRight size={15} /></Link><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div></div></header>;
}