"use client";

import { FaStar, FaQuoteLeft } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const clientsData = [
  {
    id: 1,
    name: "B.C. Sen Jewellers",
    location: "Kolkata",
    logo: "/clients/logos/1.jpeg",
    rating: 5,
    caption: "Exceptional web solutions that elevated how customers discover our collections online.",
  },
  {
    id: 2,
    name: "Online Medical Store",
    location: "Bhopal",
    logo: "/clients/logos/2.png",
    rating: 5,
    caption: "Simple, fast, and reliable development. Smooth delivery from scope to launch.",
  },
  {
    id: 3,
    name: "Pizzawale",
    location: "West Bengal",
    logo: "/clients/logos/3.png",
    rating: 5,
    caption: "Professional execution on a sensible budget with quick post-launch tweaks.",
  },
  {
    id: 4,
    name: "A.I.D.M",
    location: "Kolkata",
    logo: "/clients/logos/4.jpeg",
    rating: 5,
    caption: "Really solid communication and clean final result. Very satisfied with the build.",
  },
  {
    id: 5,
    name: "80+ More Businesses",
    location: "Across India",
    logo: "/clients/logos/5.png",
    rating: 5,
    caption: "Local retailers, clinics, startups, and service teams relying on our builds daily.",
  },
];

const ClientsSection = () => {
  return (
    <section className="bg-main-alt border-t border-line py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionTitle
          index="06 / Client Proof"
          title="Trusted by teams across India"
          subtitle="A snapshot of the businesses we have helped ship faster websites, storefronts, and customer-ready portals."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientsData.map((client, idx) => (
            <article
              key={client.id}
              className={`flex flex-col justify-between gap-6 rounded-2xl bg-accent border border-line shadow-soft p-7 transition-all duration-200 hover:border-line-strong hover:-translate-y-0.5 ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-white border border-line p-2.5">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div
                  className="flex items-center gap-1 text-loud text-sm"
                  aria-label={`${client.rating} out of 5 stars`}
                >
                  {Array.from({ length: client.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <FaQuoteLeft className="text-loud text-lg mb-3 opacity-70" />
                <p
                  className={`leading-relaxed text-ink-secondary ${
                    idx === 0 ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
                  }`}
                >
                  {client.caption}
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
                <h3 className="font-display text-base font-semibold text-ink-main">
                  {client.name}
                </h3>
                <span className="shrink-0 text-xs font-medium text-ink-muted">
                  {client.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
