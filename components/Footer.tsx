"use client";

import { useEffect, useState } from "react";
import { links } from "@/app/data";
import Silk from "./Silk";

const icons = {
  github:
    "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3",
  linkedin:
    "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3-1.9 0-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z",
  email: "M2 4h20a2 2 0 0 1 2 2v.6l-12 7.2L0 6.6V6a2 2 0 0 1 2-2zm-2 5v9a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V9l-12 7.2z",
  resume: "M5 0h9v7h7v15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm11 0 5 5h-5zM7 12v2h10v-2zm0 5v2h7v-2z",
};

const items = [
  { icon: icons.github, label: "GitHub", detail: "sanath9712", href: links.github },
  { icon: icons.linkedin, label: "LinkedIn", detail: "sanathbhimsen", href: links.linkedin },
  ...(links.email
    ? [{ icon: icons.email, label: "Email", detail: links.email, href: `mailto:${links.email}` }]
    : []),
  { icon: icons.resume, label: "Résumé", detail: "PDF", href: links.resume },
];

export default function Footer() {
  // The page is built ahead of time, so the visitor's browser keeps the year right.
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer id="contact">
      <Silk quiet />
      <div className="wrap">
        <h2>Contact</h2>
        <ul className="contacts">
          {items.map((item) => (
            <li key={item.label}>
              <a href={item.href}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
                <span>
                  <strong>{item.label}</strong> {item.detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="closing">
          <p suppressHydrationWarning>© {year} Sanath Bhimsen. All rights reserved.</p>
          <p>Thank you for visiting my portfolio!</p>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
