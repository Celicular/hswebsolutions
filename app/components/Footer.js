"use client";

import Link from "next/link";
import BrandMark from "./BrandMark";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#05070c] text-white border-t border-white/10">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.85fr_0.9fr_1.15fr] gap-12 pb-16 border-b border-white/10">
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-flex items-center gap-3 text-white no-underline w-fit">
              <BrandMark size={34} />
              <span className="font-display text-[1.15rem] font-semibold">HS Web Solutions</span>
            </Link>
            <p className="text-[0.95rem] text-white/60 leading-relaxed max-w-[340px]">
              Custom websites, full-stack web applications, and performance marketing built for growing businesses.
            </p>
            <div className="flex gap-2.5 mt-1">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-loud hover:border-loud transition-colors text-sm"><FaGithub /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-loud hover:border-loud transition-colors text-sm"><FaLinkedin /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-loud hover:border-loud transition-colors text-sm"><FaInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-loud hover:border-loud transition-colors text-sm"><FaTwitter /></a>
            </div>
          </div>

          <div>
            <h4 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white/50 mb-5">
              Pages
            </h4>
            <ul className="flex flex-col gap-3 text-[0.94rem]">
              <li><Link href="/" className="text-white/75 hover:text-white no-underline">Home</Link></li>
              <li><Link href="/services" className="text-white/75 hover:text-white no-underline">Services</Link></li>
              <li><Link href="/about" className="text-white/75 hover:text-white no-underline">About</Link></li>
              <li><Link href="/pricing" className="text-white/75 hover:text-white no-underline">Pricing</Link></li>
              <li><Link href="/billings" className="text-white/75 hover:text-white no-underline">Billings</Link></li>
              <li><Link href="/blog" className="text-white/75 hover:text-white no-underline">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white/50 mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-3 text-[0.94rem]">
              <li><Link href="/services" className="text-white/75 hover:text-white no-underline">Web Development</Link></li>
              <li><Link href="/services" className="text-white/75 hover:text-white no-underline">E-Commerce</Link></li>
              <li><Link href="/services" className="text-white/75 hover:text-white no-underline">UI/UX Design</Link></li>
              <li><Link href="/services" className="text-white/75 hover:text-white no-underline">Google Ads</Link></li>
              <li><Link href="/pricing" className="text-white/75 hover:text-white no-underline">Hosting &amp; Care</Link></li>
              <li><Link href="/contact" className="text-loud hover:text-white font-semibold no-underline">Get Estimate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white/50 mb-5">
              Contact
            </h4>
            <div className="flex flex-col gap-3.5 text-[0.94rem] text-white/75">
              <div className="flex items-start gap-3">
                <FaPhone className="text-loud mt-1 text-xs shrink-0" />
                <a href="tel:+919942868093" className="text-white/75 hover:text-white no-underline">+91 9942868093</a>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-loud mt-1 text-xs shrink-0" />
                <a href="mailto:hsg090907.jsr@gmail.com" className="text-white/75 hover:text-white no-underline">hsg090907.jsr@gmail.com</a>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-loud mt-1 text-xs shrink-0" />
                <span>Adityapur, Jamshedpur, Jharkhand 831013</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex items-center justify-between gap-4 flex-wrap text-[0.84rem] text-white/50">
          <p>© {new Date().getFullYear()} HS Web Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/billings" className="text-white/60 hover:text-white no-underline">Track Proposal</Link>
            <Link href="/contact" className="text-white/60 hover:text-white no-underline">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
