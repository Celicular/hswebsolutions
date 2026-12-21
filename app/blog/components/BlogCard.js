'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const BlogCard = ({ post }) => {
  const { title, slug, excerpt, image_url, tags } = post;
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { stiffness: 300, damping: 30 });

  const tagArray = tags ? tags.split(',').map(tag => tag.trim()) : [];

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      className="h-full rounded-2xl bg-accent border border-line overflow-hidden shadow-soft transition-colors hover:border-loud-border hover:shadow-elev"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        z: 0
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Link href={`/blog/${slug}`} className="flex flex-col h-full">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-recessed">
          <Image
            src={image_url || '/images/blog-placeholder.jpg'}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300"
          />

          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 z-10">
            {tagArray.map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-main/90 border border-line-strong px-2.5 py-0.5 text-[11px] font-medium text-ink-main"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold leading-snug text-ink-main mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed mb-5 line-clamp-3 flex-1">
            {excerpt}
          </p>

          <div className="pt-4 border-t border-line flex items-center">
            <motion.span
              className="inline-flex items-center gap-2 text-sm font-semibold text-loud"
              initial={{ x: 0 }}
              animate={isHovered ? { x: 5 } : { x: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              Read More
              <svg
                className="w-4 h-4"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 6L19 12L13 18M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogCard;
