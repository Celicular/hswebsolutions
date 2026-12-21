'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogSidebar() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const sidebarVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  const categories = [
    { name: 'Web Development', count: 12, slug: 'web-development' },
    { name: 'Design', count: 8, slug: 'design' },
    { name: 'SEO', count: 5, slug: 'seo' },
    { name: 'Marketing', count: 7, slug: 'marketing' },
    { name: 'Business', count: 4, slug: 'business' },
  ];

  const recentPosts = [
    {
      title: 'How to Optimize Your Website for Mobile Users',
      date: 'June 12, 2023',
      slug: 'optimize-website-mobile-users'
    },
    {
      title: '10 SEO Strategies That Actually Work in 2023',
      date: 'May 28, 2023',
      slug: '10-seo-strategies-2023'
    },
    {
      title: 'The Importance of Web Accessibility',
      date: 'May 15, 2023',
      slug: 'importance-web-accessibility'
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setSubscribed(true);

    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <motion.aside
      className="flex flex-col gap-6"
      initial="hidden"
      animate="visible"
      variants={sidebarVariants}
    >
      <motion.div
        className="rounded-2xl bg-accent border border-line p-6 shadow-soft"
        variants={itemVariants}
      >
        <h3 className="font-display text-lg font-bold text-ink-main mb-4 pb-3 border-b border-line">
          Categories
        </h3>
        <ul className="space-y-1">
          {categories.map((category, index) => (
            <li key={index}>
              <Link
                href={`/blog/category/${category.slug}`}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-ink-secondary transition-colors hover:bg-recessed hover:text-loud"
              >
                <span>{category.name}</span>
                <span className="font-mono text-xs text-ink-muted bg-recessed px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="rounded-2xl bg-accent border border-line p-6 shadow-soft"
        variants={itemVariants}
      >
        <h3 className="font-display text-lg font-bold text-ink-main mb-4 pb-3 border-b border-line">
          Recent Posts
        </h3>
        <ul className="divide-y divide-line">
          {recentPosts.map((post, index) => (
            <li key={index} className="py-3 first:pt-0 last:pb-0">
              <Link href={`/blog/${post.slug}`} className="group block">
                <h4 className="text-sm font-semibold text-ink-main group-hover:text-loud transition-colors leading-snug mb-1">
                  {post.title}
                </h4>
                <span className="font-mono text-xs text-ink-muted">{post.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="rounded-2xl bg-accent border border-line p-6 shadow-soft"
        variants={itemVariants}
      >
        <h3 className="font-display text-lg font-bold text-ink-main mb-3 pb-3 border-b border-line">
          Newsletter
        </h3>
        <div>
          <p className="text-sm text-ink-muted mb-4 leading-relaxed">
            Subscribe to get the latest updates directly to your inbox
          </p>

          {subscribed ? (
            <div className="rounded-xl bg-loud-soft border border-loud-border px-4 py-3 text-sm font-medium text-loud">
              <p>Thank you for subscribing!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-xl bg-recessed border border-line-strong px-4 py-2.5 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud"
                required
              />
              <button
                type="submit"
                className="w-full rounded-full bg-loud px-5 py-2.5 text-sm font-semibold text-loud-ink transition-colors hover:bg-loud-hover"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </motion.div>

      <motion.div
        className="rounded-2xl bg-accent border border-line p-6 shadow-soft"
        variants={itemVariants}
      >
        <h3 className="font-display text-lg font-bold text-ink-main mb-4 pb-3 border-b border-line">
          Popular Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          <Link href="/blog/tag/html" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">HTML</Link>
          <Link href="/blog/tag/css" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">CSS</Link>
          <Link href="/blog/tag/javascript" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">JavaScript</Link>
          <Link href="/blog/tag/react" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">React</Link>
          <Link href="/blog/tag/nextjs" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">Next.js</Link>
          <Link href="/blog/tag/responsive" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">Responsive</Link>
          <Link href="/blog/tag/ui" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">UI</Link>
          <Link href="/blog/tag/ux" className="rounded-full bg-recessed border border-line px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-loud-border hover:bg-loud-soft hover:text-loud">UX</Link>
        </div>
      </motion.div>
    </motion.aside>
  );
}
