"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaBriefcase,
  FaStore,
  FaGraduationCap,
  FaHospital,
  FaHotel,
  FaHome,
  FaChurch,
  FaCarAlt,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const sectors = [
  {
    name: "Corporate",
    code: "IND-01",
    icon: <FaBriefcase />,
    summary: "Authority-driven company portals, lead pipelines, and team dashboards.",
    features: ["Multi-page brand sites", "Lead qualification forms", "Analytics & CRM routing"],
  },
  {
    name: "Retail & E-Com",
    code: "IND-02",
    icon: <FaStore />,
    summary: "Fast online catalogs with checkout, inventory controls, and order tracking.",
    features: ["Razorpay / UPI checkout", "Product filtering & search", "WhatsApp order alerts"],
  },
  {
    name: "Education",
    code: "IND-03",
    icon: <FaGraduationCap />,
    summary: "Admission portals, course catalogs, and faculty update workflows.",
    features: ["Online inquiry funnels", "Downloadable syllabus hubs", "Event & notice boards"],
  },
  {
    name: "Healthcare",
    code: "IND-04",
    icon: <FaHospital />,
    summary: "Patient-first clinic and pharmacy sites built for trust and quick bookings.",
    features: ["Appointment scheduling", "Doctor & clinic profiles", "Local SEO visibility"],
  },
  {
    name: "Hospitality",
    code: "IND-05",
    icon: <FaHotel />,
    summary: "Visual menus, table reservations, and direct booking engines for venues.",
    features: ["Interactive menu grids", "Location & maps integration", "Instant booking requests"],
  },
  {
    name: "Real Estate",
    code: "IND-06",
    icon: <FaHome />,
    summary: "Property showcase listings with filterable search and broker callbacks.",
    features: ["Property detail templates", "Site-visit booking forms", "High-intent ad landings"],
  },
  {
    name: "Community",
    code: "IND-07",
    icon: <FaChurch />,
    summary: "Accessible organization websites with event calendars and donation flows.",
    features: ["Schedule & archive pages", "Contribution gateways", "Simple CMS updates"],
  },
  {
    name: "Automotive",
    code: "IND-08",
    icon: <FaCarAlt />,
    summary: "Showroom inventories, service bookings, and comparison layouts.",
    features: ["Vehicle spec showcases", "Test-drive lead capture", "Service reminders"],
  },
];

const Industries = () => {
  const [selectedName, setSelectedName] = useState(sectors[0].name);
  const active = sectors.find((s) => s.name === selectedName) || sectors[0];

  return (
    <section className="bg-main border-t border-line py-20 lg:py-24" id="industries">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionTitle
          index="05 / Sector Experience"
          title="Tailored architectures across industries"
          subtitle="Different businesses convert differently. We shape navigation, content flow, and integrations around how your buyers decide."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {sectors.map((sector) => {
              const isSelected = sector.name === selectedName;
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() => setSelectedName(sector.name)}
                  aria-pressed={isSelected}
                  className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "bg-accent border-loud shadow-soft text-ink-main"
                      : "bg-main-alt border-line hover:border-line-strong hover:bg-accent text-ink-secondary"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base transition-colors ${
                      isSelected
                        ? "bg-loud text-loud-ink"
                        : "bg-loud-soft text-loud group-hover:bg-loud group-hover:text-loud-ink"
                    }`}
                  >
                    {sector.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {sector.code}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-semibold text-ink-main truncate">
                      {sector.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-5 rounded-2xl bg-accent border border-line shadow-soft p-7 sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-loud-soft text-loud text-xl">
                {active.icon}
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {active.code} / ACTIVE PROFILE
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-ink-main">
              {active.name} Web Solutions
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
              {active.summary}
            </p>

            <div className="mt-6 border-t border-line pt-5">
              <span className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
                Typical Deliverables
              </span>
              <ul className="mt-3.5 space-y-3">
                {active.features.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink-secondary">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-loud-soft text-loud text-[10px]">
                      <FaCheck />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/contact?industry=${encodeURIComponent(active.name)}`}
              className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>Discuss a {active.name} Build</span>
              <FaArrowRight />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Industries;
