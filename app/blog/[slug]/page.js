'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EstimateCallout from '../components/EstimateCallout';

const FALLBACK_IMAGE = '/images/redesign/stock-workspace.jpg';

export default function BlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const { slug } = params;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchBlogPost();
  }, [slug]);

  const fetchBlogPost = async () => {
    if (!slug) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/blog-posts?slug=${slug}`);

      if (!response.ok) {
        throw new Error('Failed to fetch blog post');
      }

      const data = await response.json();

      if (data.posts.length === 0) {
        throw new Error('Blog post not found');
      }

      setPost(data.posts[0]);

      if (data.posts[0].tags && data.posts[0].tags.length > 0) {
        const tag = data.posts[0].tags[0];
        const relatedResponse = await fetch(`/api/blog-posts?tag=${tag}&limit=3`);

        if (relatedResponse.ok) {
          const relatedData = await relatedResponse.json();
          setRelatedPosts(relatedData.posts.filter(p => p.id !== data.posts[0].id));
        }
      }

      setLoading(false);
    } catch (err) {
      console.error('Error fetching blog post:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const renderContent = (content) => {
    if (!content) return null;

    const regex = /img\(([^)]+)\)/g;
    const containsHtml = /<[a-z][\s\S]*>/i.test(content);

    if (containsHtml) {
      let processedContent = content;
      let match;

      while ((match = regex.exec(content)) !== null) {
        const imageName = match[1];
        const imgTag = `<div class="my-10 flex flex-col gap-2.5">
          <img src="/uploads/${imageName}.jpg" alt="${imageName}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" class="w-full max-w-full rounded-2xl border border-line object-cover" />
          <span class="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">${imageName.replace(/-/g, ' ')}</span>
        </div>`;

        processedContent = processedContent.replace(match[0], imgTag);
      }

      return <div dangerouslySetInnerHTML={{ __html: processedContent }} />;
    }

    const parts = content.split(regex);
    const imageNames = [];
    let match;
    while ((match = regex.exec(content)) !== null) {
      imageNames.push(match[1]);
    }

    const renderedContent = [];

    parts.forEach((part, index) => {
      if (part.trim()) {
        renderedContent.push(<p key={`text-${index}`}>{part}</p>);
      }

      if (index < parts.length - 1 && imageNames[index]) {
        renderedContent.push(
          <div key={`img-${index}`} className="my-10 flex flex-col gap-2.5">
            <img
              src={`/uploads/${imageNames[index]}.jpg`}
              alt={imageNames[index]}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-full max-w-full rounded-2xl border border-line object-cover"
            />
            <span className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              {imageNames[index].replace(/-/g, ' ')}
            </span>
          </div>
        );
      }
    });

    return renderedContent;
  };

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <section className="w-full bg-[#05070c] text-white pt-32 pb-16">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <p className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud">
                Engineering Journal
              </p>
            </div>
          </section>
          <section className="w-full bg-main py-24 flex-1">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <div className="flex flex-col items-center justify-center gap-4 py-28 rounded-2xl bg-main-alt border border-line">
                <div className="h-10 w-10 rounded-full border-4 border-line-strong border-t-loud animate-spin" />
                <p className="text-sm text-ink-muted">Loading blog post...</p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <section className="w-full bg-[#05070c] text-white pt-36 pb-16">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <button
                onClick={() => router.push('/blog')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-loud mb-8"
              >
                <FaArrowLeft className="text-xs" />
                <span>Back to Blog</span>
              </button>
              <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-white">
                Article unavailable
              </h1>
            </div>
          </section>
          <section className="w-full bg-main py-20 lg:py-28 flex-1">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <div className="rounded-2xl bg-main-alt border border-status-err p-12 max-w-2xl">
                <h2 className="font-display text-2xl font-medium mb-2 text-status-err">Error</h2>
                <p className="text-[0.98rem] text-ink-secondary mb-6">{error}</p>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-full bg-[#05070c] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009] no-underline"
                >
                  Browse all articles
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <section className="w-full bg-[#05070c] text-white pt-36 pb-16">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <button
                onClick={() => router.push('/blog')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-loud mb-8"
              >
                <FaArrowLeft className="text-xs" />
                <span>Back to Blog</span>
              </button>
              <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-white">
                Blog post not found
              </h1>
            </div>
          </section>
          <section className="w-full bg-main py-20 lg:py-28 flex-1">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <div className="rounded-2xl bg-main-alt border border-line p-12 max-w-2xl">
                <p className="text-[0.98rem] text-ink-muted mb-6">The requested blog post could not be found.</p>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-full bg-[#05070c] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009] no-underline"
                >
                  Browse all articles
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const coverSrc = post.featuredImage || post.image_url || FALLBACK_IMAGE;

  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <section className="relative bg-[#05070c] text-white overflow-hidden">
          <div className="relative min-h-[58vh] lg:min-h-[66vh] flex flex-col justify-end overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={coverSrc}
                alt={post.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="h-full w-full object-cover object-center opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/86 to-[#05070c]/30" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05070c] to-transparent" />
            </div>

            <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-36 sm:pt-44 lg:pt-48 pb-16 lg:pb-20">
              <motion.button
                type="button"
                onClick={() => router.push('/blog')}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-loud mb-10"
              >
                <FaArrowLeft className="text-xs" />
                <span>Back to Blog</span>
              </motion.button>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
              >
                {formatDate(post.createdAt)}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="font-display text-[clamp(2.5rem,5vw,4.7rem)] font-medium leading-[1.04] tracking-[-0.035em] text-white max-w-[20ch] mb-7"
              >
                {post.title}
              </motion.h1>

              {post.tags && post.tags.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16 }}
                  className="flex flex-wrap gap-2"
                >
                  {post.tags.map((tag, index) => (
                    <Link
                      key={index}
                      href={`/blog?tag=${encodeURIComponent(tag)}`}
                      className="rounded-md bg-stone-card px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#090b0f] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
                    >
                      {tag}
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </section>

        <section className="w-full bg-main border-t border-line py-16 lg:py-28">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-10 lg:gap-16 items-start">
              <aside className="lg:sticky lg:top-28 flex flex-col gap-6 pb-8 lg:pb-0 border-b lg:border-b-0 border-line">
                <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Article
                </p>
                <div className="space-y-4">
                  <div>
                    <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-1">
                      Published
                    </span>
                    <p className="text-[0.95rem] font-medium text-ink-main">
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-line">
                    <p className="text-[0.92rem] text-ink-muted leading-relaxed mb-4">
                      Need help putting these ideas into production?
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-ink-main border-b border-line-strong pb-0.5 transition-colors hover:text-loud hover:border-loud no-underline"
                    >
                      <span>Start a project</span>
                      <FaArrowRight className="text-[0.68rem] text-loud" />
                    </Link>
                  </div>
                </div>
              </aside>

              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6 }}
                className="w-full min-w-0"
              >
                <div className="w-full max-w-[78ch] aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-[#05070c] mb-12">
                  <img
                    src={coverSrc}
                    alt={post.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="max-w-[78ch] text-[1.06rem] md:text-[1.12rem] leading-[1.78] text-ink-secondary [&_p]:mb-6 [&_p:last-child]:mb-0 [&_h1]:font-display [&_h1]:text-[clamp(1.9rem,3.2vw,2.5rem)] [&_h1]:font-medium [&_h1]:leading-[1.12] [&_h1]:tracking-[-0.025em] [&_h1]:text-ink-main [&_h1]:mt-12 [&_h1]:mb-5 [&_h2]:font-display [&_h2]:text-[clamp(1.55rem,2.5vw,2rem)] [&_h2]:font-medium [&_h2]:leading-[1.18] [&_h2]:tracking-[-0.022em] [&_h2]:text-ink-main [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-medium [&_h3]:text-ink-main [&_h3]:mt-9 [&_h3]:mb-3 [&_h4]:font-display [&_h4]:text-[1.12rem] [&_h4]:font-medium [&_h4]:text-ink-main [&_h4]:mt-7 [&_h4]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2.5 [&_li]:leading-relaxed [&_a]:text-loud [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-loud-hover [&_blockquote]:border-l-4 [&_blockquote]:border-loud [&_blockquote]:bg-main-alt [&_blockquote]:rounded-r-2xl [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:my-8 [&_blockquote]:italic [&_blockquote]:text-ink-main [&_pre]:bg-main-alt [&_pre]:border [&_pre]:border-line [&_pre]:rounded-2xl [&_pre]:p-6 [&_pre]:overflow-x-auto [&_pre]:my-8 [&_pre]:text-sm [&_pre]:font-mono [&_code]:font-mono [&_code]:text-sm [&_code]:bg-main-alt [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_img]:rounded-2xl [&_img]:my-8 [&_img]:w-full [&_img]:border [&_img]:border-line [&_hr]:border-line [&_hr]:my-10 [&_strong]:text-ink-main [&_strong]:font-semibold [&_table]:w-full [&_table]:my-8 [&_table]:border-collapse [&_th]:border [&_th]:border-line-strong [&_th]:bg-main-alt [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-sm [&_th]:font-semibold [&_th]:text-ink-main [&_td]:border [&_td]:border-line [&_td]:px-4 [&_td]:py-3 [&_td]:text-sm">
                  {renderContent(post.content)}
                </div>
              </motion.article>
            </div>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="w-full bg-main-alt border-t border-line py-20 lg:py-28">
            <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-6 lg:gap-16 mb-14">
                <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Keep Reading
                </p>
                <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main">
                  Related articles.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                {relatedPosts.map((relatedPost, idx) => (
                  <motion.div
                    key={relatedPost.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                  >
                    <Link href={`/blog/${relatedPost.slug}`} className="group block h-full no-underline">
                      <div className="h-full flex flex-col rounded-2xl bg-main border border-line overflow-hidden transition-colors duration-200 hover:border-line-strong">
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070c]">
                          <img
                            src={relatedPost.featuredImage || relatedPost.image_url || FALLBACK_IMAGE}
                            alt={relatedPost.title}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex-1 p-7 flex flex-col gap-3">
                          <h3 className="font-display text-[1.35rem] font-medium leading-[1.2] text-ink-main group-hover:text-loud transition-colors line-clamp-2">
                            {relatedPost.title}
                          </h3>
                          <p className="text-[0.94rem] text-ink-muted leading-relaxed line-clamp-3 flex-1">
                            {relatedPost.excerpt}
                          </p>
                          <div className="pt-4 mt-2 border-t border-line inline-flex items-center gap-2 text-sm font-semibold text-ink-main group-hover:text-loud">
                            <span>Read article</span>
                            <FaArrowRight className="text-[0.68rem] text-loud transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        <EstimateCallout />
      </main>
      <Footer />
    </div>
  );
}
