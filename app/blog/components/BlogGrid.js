'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import HydrateCard from '../../components/HydrateCard';

const FALLBACK_IMAGE = '/images/redesign/stock-workspace.jpg';

const BlogGrid = () => {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchResults, setSearchResults] = useState(null);

  const search = searchParams.get('search');
  const tag = searchParams.get('tag');

  useEffect(() => {
    fetchPosts();
  }, [currentPage, search, tag]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      let apiUrl = `/api/blog-posts?page=${currentPage}&limit=6`;

      if (tag) {
        apiUrl += `&tag=${encodeURIComponent(tag)}`;
      }

      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();

      let filteredPosts = data.posts;
      if (search) {
        const searchLower = search.toLowerCase();
        filteredPosts = data.posts.filter(post =>
          post.title.toLowerCase().includes(searchLower) ||
          post.excerpt.toLowerCase().includes(searchLower) ||
          post.content.toLowerCase().includes(searchLower)
        );

        setSearchResults({
          term: search,
          count: filteredPosts.length,
          total: data.posts.length
        });
      } else {
        setSearchResults(null);
      }

      setPosts(filteredPosts);
      setTotalPages(data.totalPages);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load blog posts. Please try again later.');
      setLoading(false);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  if (loading) {
    return (
      <div className="w-full">
        <div className="flex flex-col items-center justify-center gap-4 py-24 rounded-2xl bg-main-alt border border-line">
          <div className="h-10 w-10 rounded-full border-4 border-line-strong border-t-loud animate-spin" />
          <p className="text-sm text-ink-muted">Loading blog posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full">
        <div className="rounded-2xl bg-main-alt border border-status-err p-12 text-center">
          <h3 className="font-display text-2xl font-medium text-status-err mb-2">Unable to load articles</h3>
          <p className="text-sm text-ink-secondary">{error}</p>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="w-full">
        <div className="rounded-2xl bg-main-alt border border-line p-14 text-center">
          {searchResults ? (
            <>
              <h3 className="font-display text-2xl font-medium text-ink-main mb-2">No results found</h3>
              <p className="text-[0.96rem] text-ink-muted mb-7">
                Your search for &quot;{searchResults.term}&quot; did not match any posts.
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full bg-[#05070c] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                View all posts
              </Link>
            </>
          ) : tag ? (
            <>
              <h3 className="font-display text-2xl font-medium text-ink-main mb-2">No posts found in this category</h3>
              <p className="text-[0.96rem] text-ink-muted mb-7">
                There are no posts available with the tag &quot;{tag}&quot;.
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full bg-[#05070c] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                View all posts
              </Link>
            </>
          ) : (
            <>
              <h3 className="font-display text-2xl font-medium text-ink-main mb-2">No posts found</h3>
              <p className="text-[0.96rem] text-ink-muted">Check back later for new content.</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {searchResults && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-main-alt border border-line px-6 py-4">
          <p className="text-sm text-ink-secondary">
            {searchResults.count > 0
              ? `Found ${searchResults.count} result${searchResults.count !== 1 ? 's' : ''} for "${searchResults.term}"`
              : `No results found for "${searchResults.term}"`}
          </p>
          <Link
            href="/blog"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-main border-b border-line-strong pb-0.5 transition-colors hover:text-loud hover:border-loud no-underline"
          >
            Clear search
          </Link>
        </div>
      )}

      {tag && !searchResults && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-main-alt border border-line px-6 py-4">
          <p className="text-sm text-ink-secondary">
            Showing posts tagged with:{' '}
            <span className="font-semibold text-loud">{tag}</span>
          </p>
          <Link
            href="/blog"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-main border-b border-line-strong pb-0.5 transition-colors hover:text-loud hover:border-loud no-underline"
          >
            Clear filter
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
        {posts.map((post, index) => (
          <BlogPostItem key={post.id} post={post} index={index} />
        ))}
      </div>

      <div className="mt-14 pt-8 border-t border-line flex items-center justify-between gap-4 flex-wrap">
        <span className="font-mono text-[0.84rem] uppercase tracking-[0.08em] text-ink-muted">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center gap-3">
          <button
            className="rounded-full border border-line-strong bg-main px-6 py-2.5 text-sm font-medium text-ink-main transition-colors hover:bg-[#05070c] hover:text-white hover:border-[#05070c] disabled:opacity-35 disabled:pointer-events-none"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <button
            className="rounded-full border border-line-strong bg-main px-6 py-2.5 text-sm font-medium text-ink-main transition-colors hover:bg-[#05070c] hover:text-white hover:border-[#05070c] disabled:opacity-35 disabled:pointer-events-none"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

const BlogPostItem = ({ post, index }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <HydrateCard variant={index % 2 === 0 ? 'shutter' : 'flip3d'} index={index} delayStep={0.08} className="rounded-2xl overflow-hidden">
      <article className="group flex h-full flex-col rounded-2xl bg-main-alt border border-line overflow-hidden transition-colors duration-200 hover:border-line-strong">
        <Link href={`/blog/${post.slug}`} className="block aspect-[16/10] w-full overflow-hidden bg-[#05070c]">
          <img
            src={post.featuredImage || post.image_url || FALLBACK_IMAGE}
            alt={post.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <div className="flex flex-1 flex-col p-7 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[0.74rem] uppercase tracking-[0.08em] text-ink-muted" title={formatDate(post.createdAt)}>
              {formatDate(post.createdAt)}
            </span>
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {post.tags.slice(0, 2).map((tag, idx) => (
                  <Link
                    key={idx}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="rounded-md bg-stone-card px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#090b0f] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <h3 className="font-display text-[1.4rem] lg:text-[1.55rem] font-medium leading-[1.18] tracking-[-0.022em] text-ink-main mb-3.5 transition-colors group-hover:text-loud line-clamp-2">
            <Link href={`/blog/${post.slug}`} className="no-underline text-inherit">
              {post.title}
            </Link>
          </h3>
          <p className="text-[0.95rem] text-ink-muted leading-relaxed mb-7 line-clamp-3 flex-1">
            {post.excerpt}
          </p>
          <div className="pt-5 border-t border-line">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2.5 text-[0.9rem] font-semibold text-ink-main transition-colors hover:text-loud no-underline"
            >
              <span>Read article</span>
              <FaArrowRight className="text-[0.7rem] text-loud transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    </HydrateCard>
  );
};

export default BlogGrid;
