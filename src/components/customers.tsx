"use client";

import { useLanguage } from "@/lib/language-context";

const CUSTOMERS: { name: string; file: string; dark?: boolean }[] = [
  { name: "AAA Service Station", file: "aaa-service-station" },
  { name: "AKR & Sons", file: "akr-and-sons" },
  { name: "GW Auto Care", file: "gw-auto-care" },
  { name: "MN Auto Care", file: "mn-auto-care", dark: true },
  { name: "Susil Autozone Electricals", file: "susil-autozone-electricals" },
  { name: "Torque Nimal Auto", file: "torque-nimal-auto" },
  { name: "Victory Auto Service", file: "victory-auto-service" },
  { name: "Yasiru Motors and Service Center", file: "yasiru-motors" },
];

export function Customers() {
  const { t } = useLanguage();

  return (
    <section id="customers" className="section section-light">
      <div className="container">
        <div className="fade-in-up section-head">
          <div className="section-label lb">{t.custLabel}</div>
          <h2 className="lh section-title">{t.custHeading}</h2>
        </div>
        <ul className="customer-grid fade-in-up">
          {CUSTOMERS.map(({ name, file, dark }) => (
            <li key={file} className="customer-card">
              <div className={dark ? "customer-logo customer-logo-dark" : "customer-logo"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/customers/${file}.webp`} alt="" loading="lazy" decoding="async" />
              </div>
              <span className="customer-name">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
