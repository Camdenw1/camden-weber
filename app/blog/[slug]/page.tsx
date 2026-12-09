import { getPostBySlug, getAllPosts, getRelatedPosts, getAdjacentPosts } from '@/lib/posts'
import { remark } from 'remark'
import html from 'remark-html'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostCoverFallback from '@/components/PostCoverFallback'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      // Posts with a cover photo use it as the link preview; others fall back to the site image.
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  }
}

async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown)
  return result.toString()
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const contentHtml = await markdownToHtml(post.content)
  const related = getRelatedPosts(slug, post.tags || [])
  const { prev, next } = getAdjacentPosts(slug)

  return (
    <div data-page="blog" data-detail className="site pb-24">

      {/* Photographs retain their subjects and sit within the page gutters. */}
      {post.coverImage && (
        <div className="px-6 pt-28 md:pt-32">
          <div className={`relative mx-auto overflow-hidden rounded-2xl bg-sage/10 ${post.coverLayout === 'portrait' ? 'w-full max-w-[360px] aspect-[3/4]' : 'max-w-5xl aspect-[4/3] md:aspect-[2/1]'}`}>
            <Image src={post.coverImage} alt={post.coverAlt ?? post.title} fill sizes={post.coverLayout === 'portrait' ? '(max-width: 407px) calc(100vw - 3rem), 360px' : '(max-width: 1023px) calc(100vw - 3rem), 64rem'} className={post.coverLayout === 'portrait' ? 'object-contain' : 'object-cover'} style={{ objectPosition: post.coverPosition ?? 'center 30%' }} priority />
          </div>
        </div>
      )}

      <div className={`px-6 ${post.coverImage ? 'pt-8 md:pt-10' : 'pt-24 md:pt-28'}`}>
        <div className="max-w-2xl mx-auto">

          {/* Back link */}
          <Link href="/blog" className="text-sm text-stone hover:text-bark transition-colors mb-10 inline-flex items-center min-h-11">
            ← All posts
          </Link>

          {/* Posts without a photo keep the square placeholder card */}
          {!post.coverImage && (
            <div className="relative aspect-square w-1/2 overflow-hidden mb-8">
              <PostCoverFallback slug={post.slug} title={post.title} tags={post.tags} readingTime={post.readingTime} />
            </div>
          )}

          {/* Post header */}
          <header className="mb-12">
            <h1 className="font-serif text-3xl md:text-4xl font-semibold leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 flex-wrap">
              <time className="text-stone text-sm font-sans">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
                })}
              </time>
              <span className="text-stone/50 text-sm">·</span>
              <span className="text-stone text-sm font-sans">{post.readingTime} min read</span>
              {post.tags && post.tags.map(tag => (
                <span key={tag} className="text-xs font-sans text-stone rounded-md bg-sage/15 px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Post content */}
          <div
            className="prose-camden"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Related posts */}
          {related.length > 0 && (
            <div className="mt-16 pt-8 border-t border-stone/20">
              <h2 className="font-serif text-xl mb-6">Related Posts</h2>
              <div className="space-y-5">
                {related.map(r => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex gap-4 items-center">
                    <div className="relative w-14 h-14 shrink-0 overflow-hidden rounded-lg">
                      {r.coverImage ? (
                        <Image src={r.coverImage} alt={r.title} fill sizes="56px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <PostCoverFallback slug={r.slug} title={r.title} />
                      )}
                    </div>
                    <div>
                      <p className="font-serif text-sm group-hover:text-rust transition-colors leading-snug">{r.title}</p>
                      <p className="text-stone text-xs mt-1 font-sans">{r.readingTime} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Prev / Next navigation */}
          {(prev || next) && (
            <div className="mt-12 pt-8 border-t border-stone/20 grid grid-cols-2 gap-8">
              <div>
                {prev && (
                  <Link href={`/blog/${prev.slug}`} className="group block">
                    <p className="text-xs text-stone font-sans uppercase tracking-widest mb-2">← Older</p>
                    <p className="font-serif text-sm leading-snug group-hover:text-rust transition-colors">{prev.title}</p>
                  </Link>
                )}
              </div>
              <div className="text-right">
                {next && (
                  <Link href={`/blog/${next.slug}`} className="group block">
                    <p className="text-xs text-stone font-sans uppercase tracking-widest mb-2">Newer →</p>
                    <p className="font-serif text-sm leading-snug group-hover:text-rust transition-colors">{next.title}</p>
                  </Link>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
