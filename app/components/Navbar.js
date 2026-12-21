"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import BrandMark from "./BrandMark";
import {
  FaMoon,
  FaSun,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTimes,
  FaArrowRight,
  FaBars,
} from "react-icons/fa";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/billings", label: "Billings" },
  { href: "/blog", label: "Blog" },
];

const darkHeroRoutes = ["/", "/services", "/about", "/pricing", "/billings", "/blog", "/contact", "/contact/get-estimate"];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = darkHeroRoutes.includes(pathname) || pathname?.startsWith("/blog/");
  const [lightMode, setLightMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", mobile: "" });
  const [formErrors, setFormErrors] = useState({ name: "", email: "", mobile: "" });

  useEffect(() => {
    const isLight = !document.documentElement.classList.contains("dark-mode");
    setLightMode(isLight);

    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.openContactSidebar = () => {
      setSidebarOpen(true);
      document.body.style.overflow = "hidden";
    };

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.style.overflow = "";
      delete window.openContactSidebar;
    };
  }, []);

  const toggleTheme = () => {
    const next = !lightMode;
    setLightMode(next);
    localStorage.setItem("lightMode", String(next));
    document.documentElement.classList.toggle("light-mode", next);
    document.documentElement.classList.toggle("dark-mode", !next);
    document.dispatchEvent(new CustomEvent("themeChanged", { detail: { lightMode: next } }));
  };

  const openSidebar = () => {
    setMobileOpen(false);
    setSidebarOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMobile = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = "";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const errors = { name: "", email: "", mobile: "" };
    if (!formData.name.trim()) {
      errors.name = "Name is required";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Enter a valid email";
      valid = false;
    }
    if (!/^[0-9]{10,12}$/.test(formData.mobile.replace(/[^0-9]/g, ""))) {
      errors.mobile = "Enter 10-12 digits";
      valid = false;
    }
    setFormErrors(errors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    closeSidebar();
    const qs = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
    }).toString();
    router.push(`/contact?${qs}`);
  };

  const darkBar = isHome || !lightMode;
  const transparentTop = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-250 ${
          transparentTop
            ? "bg-transparent border-b border-white/10"
            : darkBar
            ? "bg-[#05070c] border-b border-white/12"
            : "bg-white border-b border-black/10"
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 h-20 flex items-center justify-between gap-8">
          <Link href="/" className="inline-flex items-center gap-3 shrink-0 no-underline" onClick={closeMobile}>
            <BrandMark size={34} />
            <span
              className={`font-display text-[1.08rem] font-semibold tracking-tight ${
                darkBar ? "text-white" : "text-[#090b0f]"
              }`}
            >
              HS Web Solutions
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-9 lg:gap-11" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[0.9rem] font-medium transition-colors no-underline ${
                    darkBar
                      ? active
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                      : active
                      ? "text-[#090b0f]"
                      : "text-[#5b6370] hover:text-[#090b0f]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              className={`w-9 h-9 inline-flex items-center justify-center rounded-full border text-[0.82rem] transition-colors ${
                darkBar
                  ? "border-white/20 text-white/80 hover:text-white hover:border-white/45"
                  : "border-black/15 text-[#272d38] hover:text-[#090b0f] hover:border-black/35"
              }`}
              onClick={toggleTheme}
              aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
              title={lightMode ? "Dark mode" : "Light mode"}
            >
              {lightMode ? <FaMoon /> : <FaSun />}
            </button>
            <button
              type="button"
              className={`hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full border text-[0.82rem] transition-colors ${
                darkBar
                  ? "border-white/20 text-white/80 hover:text-white hover:border-white/45"
                  : "border-black/15 text-[#272d38] hover:text-[#090b0f] hover:border-black/35"
              }`}
              onClick={openSidebar}
              aria-label="Quick contact"
              title="Quick contact"
            >
              <FaPhone />
            </button>
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center px-6 py-2.5 rounded-full text-[0.85rem] font-semibold transition-colors whitespace-nowrap no-underline ${
                darkBar
                  ? "bg-white text-[#05070c] hover:bg-loud hover:text-[#041009]"
                  : "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009]"
              }`}
            >
              Get a free estimate
            </Link>
            <button
              type="button"
              className={`md:hidden w-9 h-9 inline-flex items-center justify-center rounded-full border text-[0.9rem] ${
                darkBar ? "border-white/25 text-white" : "border-black/20 text-[#090b0f]"
              }`}
              onClick={toggleMobile}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed top-0 right-0 bottom-0 w-[min(340px,88vw)] bg-[#05070c] border-l border-white/12 z-[200] flex flex-col transition-transform duration-250 ease-out shadow-elev ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/12">
          <div className="inline-flex items-center gap-3">
            <BrandMark size={30} />
            <span className="font-display text-[1rem] font-semibold text-white">HS Web Solutions</span>
          </div>
          <button
            type="button"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/20 text-white/80"
            onClick={closeMobile}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>
        <div className="flex flex-col p-6 gap-1.5">
          {navItems.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-3.5 rounded-xl text-[1.05rem] font-medium no-underline ${
                  active ? "bg-white/12 text-white" : "text-white/75 hover:bg-white/6 hover:text-white"
                }`}
                onClick={closeMobile}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-5 flex items-center justify-center gap-2 px-5 py-3.5 bg-loud text-[#041009] font-semibold rounded-full no-underline"
            onClick={closeMobile}
          >
            <span>Get a free estimate</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>

      <aside
        className={`fixed top-0 right-0 bottom-0 w-[min(420px,92vw)] bg-main border-l border-line z-[210] transition-transform duration-250 ease-out flex flex-col shadow-elev ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!sidebarOpen}
      >
        <div className="flex items-center justify-between px-7 py-5 border-b border-line">
          <span className="font-display text-[1.1rem] font-semibold text-ink-main">Quick Contact</span>
          <button
            type="button"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-line text-ink-secondary hover:text-ink-main"
            onClick={closeSidebar}
            aria-label="Close drawer"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-7 overflow-y-auto flex-1">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <p className="text-[0.94rem] text-ink-muted leading-relaxed">
              Leave your details and jump straight into the project estimator.
            </p>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nav-name" className="text-[0.82rem] font-medium text-ink-secondary">
                Name
              </label>
              <input
                type="text"
                id="nav-name"
                name="name"
                className="px-4 py-3 bg-recessed border border-line-strong rounded-lg text-ink-main text-[0.94rem] focus:outline-none focus:border-loud"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your full name"
              />
              {formErrors.name && <span className="text-xs text-status-err">{formErrors.name}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nav-email" className="text-[0.82rem] font-medium text-ink-secondary">
                Email
              </label>
              <input
                type="email"
                id="nav-email"
                name="email"
                className="px-4 py-3 bg-recessed border border-line-strong rounded-lg text-ink-main text-[0.94rem] focus:outline-none focus:border-loud"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@company.com"
              />
              {formErrors.email && <span className="text-xs text-status-err">{formErrors.email}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nav-mobile" className="text-[0.82rem] font-medium text-ink-secondary">
                Phone
              </label>
              <input
                type="tel"
                id="nav-mobile"
                name="mobile"
                className="px-4 py-3 bg-recessed border border-line-strong rounded-lg text-ink-main text-[0.94rem] focus:outline-none focus:border-loud"
                value={formData.mobile}
                onChange={handleInputChange}
                placeholder="10-digit mobile number"
              />
              {formErrors.mobile && <span className="text-xs text-status-err">{formErrors.mobile}</span>}
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-loud text-[#041009] border-0 rounded-full font-semibold text-[0.94rem] hover:bg-loud-hover"
            >
              <span>Continue to Estimate</span>
              <FaArrowRight className="text-xs" />
            </button>
          </form>

          <div className="h-px bg-line my-7" />

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-[0.92rem] text-ink-secondary">
              <FaPhone className="text-loud shrink-0" />
              <span>+91 9942868093</span>
            </div>
            <div className="flex items-center gap-3 text-[0.92rem] text-ink-secondary">
              <FaEnvelope className="text-loud shrink-0" />
              <span>hsg090907.jsr@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-[0.92rem] text-ink-secondary">
              <FaMapMarkerAlt className="text-loud shrink-0" />
              <span>Adityapur, Jamshedpur, Jharkhand 831013</span>
            </div>
          </div>
        </div>
      </aside>

      {(sidebarOpen || mobileOpen) && (
        <div
          className="fixed inset-0 bg-black/65 z-[150]"
          onClick={() => {
            closeSidebar();
            closeMobile();
          }}
        />
      )}
    </>
  );
}
