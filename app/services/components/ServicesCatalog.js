"use client";

import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase, FaFileAlt, FaMicrochip, FaCreditCard } from "react-icons/fa";
import ServiceCard from "../../components/ServiceCard";

const servicesData = [
  {
    index: "SRV-01",
    title: "Frontend Development",
    description: "Responsive, accessible, fast user interfaces built for clarity, smooth interactions, and mobile conversion.",
    icon: <FaCode />,
    benefits: [
      "Mobile-first responsive layouts across every breakpoint",
      "Fast load times tuned for Core Web Vitals",
      "Accessible, semantic HTML and clean navigation",
      "SEO-friendly SSR markup out of the box",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "CSS Modules", "Framer Motion"],
    methodologies: [
      "Component-driven reusable architecture",
      "Performance budgets and asset optimization",
      "Cross-browser & device QA verification",
    ],
  },
  {
    index: "SRV-02",
    title: "Backend Development",
    description: "Reliable server-side APIs, business logic, authentication, and integrations engineered to scale cleanly.",
    icon: <FaServer />,
    benefits: [
      "Clean REST & webhook API architecture",
      "Role-based auth & validated input handling",
      "Predictable scaling for growing traffic",
      "Structured logging and error visibility",
    ],
    technologies: ["Node.js", "Express.js", "Python", "REST APIs", "Webhooks"],
    methodologies: [
      "Modular service layer separation",
      "Security-first endpoint validation",
      "Automated staging and deployment checks",
    ],
  },
  {
    index: "SRV-03",
    title: "Database Management",
    description: "Well-indexed relational and document databases with scheduled backups, migrations, and strong integrity.",
    icon: <FaDatabase />,
    benefits: [
      "Normalized schemas built for fast reads",
      "Automated backups and recovery drills",
      "Safe migrations without downtime",
      "Access control and data validation",
    ],
    technologies: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firestore"],
    methodologies: [
      "Query profiling and index tuning",
      "Backup verification workflows",
      "Clear schema documentation",
    ],
  },
  {
    index: "SRV-04",
    title: "CMS & CRM Solutions",
    description: "Custom admin panels, content workflows, and customer management pipelines built around how your team works.",
    icon: <FaFileAlt />,
    benefits: [
      "Non-technical editing without breaking layout",
      "Custom roles and approval flows",
      "Centralized lead and proposal tracking",
      "Mobile-ready admin interfaces",
    ],
    technologies: ["Strapi", "Sanity", "WordPress", "Shopify", "Custom Admin"],
    methodologies: [
      "Editor-first dashboard design",
      "Phased migration and team onboarding",
      "Ongoing maintenance and updates",
    ],
  },
  {
    index: "SRV-05",
    title: "AI & Automation",
    description: "Practical automations, Discord/WhatsApp lead alerts, smart form routing, and workflow integrations.",
    icon: <FaMicrochip />,
    benefits: [
      "Instant lead notifications to your team",
      "Less repetitive manual data entry",
      "Automated invoice and proposal triggers",
      "Smart chat & support assistants",
    ],
    technologies: ["OpenAI API", "Webhooks", "Bots", "Cron Jobs", "Zapier"],
    methodologies: [
      "Rule-based reliability before AI complexity",
      "Fallback handling for edge cases",
      "Privacy-conscious data routing",
    ],
  },
  {
    index: "SRV-06",
    title: "Payment Gateway Integration",
    description: "Smooth checkout experiences with Razorpay, UPI, cards, automated verification, and invoice generation.",
    icon: <FaCreditCard />,
    benefits: [
      "Signature-verified server-side payment checks",
      "UPI, card, wallet, and netbanking support",
      "Mobile-friendly checkout reducing drop-off",
      "Automated PDF receipts and tracking",
    ],
    technologies: ["Razorpay", "Stripe", "UPI", "PayPal", "3D Secure"],
    methodologies: [
      "Full sandbox and webhook testing",
      "Clear refund & failure recovery flows",
      "Compliance-conscious transaction logs",
    ],
  },
];

export default function ServicesCatalog() {
  return (
    <section id="services-overview" className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Core Capabilities
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main max-w-[18ch] mb-5">
              Full-stack web development under one roof.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] leading-relaxed text-ink-muted max-w-[56ch]">
              Open any service spec sheet to review benefits, stack choices, and our engineering approach.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((srv, idx) => (
            <ServiceCard
              key={srv.index}
              index={srv.index}
              title={srv.title}
              description={srv.description}
              icon={srv.icon}
              benefits={srv.benefits}
              technologies={srv.technologies}
              methodologies={srv.methodologies}
              order={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
