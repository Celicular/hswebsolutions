"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

const topics = ["Development", "Design", "SEO", "Performance"];

const BlogHero = () => {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      router.push("/blog");
      return;
    }
    router.push(`/blog?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative bg-[#05070c] text-white overflow-hidden">
      <div className="relative min-h-[60vh] lg:min-h-[68vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/redesign/stock-code.jpg"
            alt="Engineering journal backdrop"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/86 to-[#05070c]/25" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05070c] to-transparent" />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-36 sm:pt-44 lg:pt-48 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-16 items-end">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
              >
                Engineering Journal
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-6 max-w-[16ch]"
              >
                Notes on building faster, clearer websites.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-[1.06rem] lg:text-[1.15rem] text-white/75 leading-relaxed max-w-[54ch]"
              >
                Practical tutorials, performance checklists, and technical guides written for founders and builders.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="rounded-2xl bg-[#0b0f17] border border-white/14 p-6 sm:p-8"
            >
              <span className="block font-mono text-[0.74rem] font-medium tracking-[0.12em] uppercase text-white/55 mb-4">
                Search Archive
              </span>
              <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 min-w-0 rounded-xl bg-[#05070c] border border-white/18 px-4 py-3.5 text-[0.94rem] text-white placeholder:text-white/40 outline-none transition-colors focus:border-loud"
                  aria-label="Search blog posts"
                />
                <button
                  type="submit"
                  className="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-white text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009]"
                  aria-label="Search"
                >
                  <FaSearch />
                </button>
              </form>
              <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <span className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-white/45">
                  Topics
                </span>
                {topics.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="text-[0.88rem] font-medium text-white/80 border-b border-white/25 pb-0.5 transition-colors hover:text-loud hover:border-loud no-underline"
                  >
                    {t}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
