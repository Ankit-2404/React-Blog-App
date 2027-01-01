import BlogCard from './BlogCard'
import { Link } from 'react-router-dom'

function FeaturedStories({ posts, loading, error, writeHref }) {
  if (error) return null
  const columns = posts.length === 1
    ? ''
    : posts.length === 2
      ? 'sm:grid-cols-2 lg:grid-cols-2'
      : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <section aria-labelledby="featured-heading" className="bg-[#F8F5F1] py-16 dark:bg-[#090909] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#792449] dark:text-[#E8C58A]">A closer look</p>
            <h2 id="featured-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F1F5] sm:text-4xl">
              Editor&apos;s Picks
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
            Recent stories from the Inkspire community, selected from the latest posts.
          </p>
        </div>

        {loading ? (
          <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-[#181818]" />
            <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-[#181818]" />
            <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-[#181818]" />
          </div>
        ) : posts.length > 0 ? (
          <div className={`grid auto-rows-fr grid-cols-1 gap-5 ${columns}`}>
            {posts.map((post) => (
              <BlogCard key={post.$id} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-white/15 dark:bg-[#181818] sm:px-10">
            <p className="font-serif text-2xl font-semibold text-slate-900 dark:text-[#F4F1F5]">
              The spotlight is waiting for a story.
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
              Share the first post and give the community something new to read.
            </p>
            <Link
              to={writeHref}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#792449] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#641D3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181818]"
            >
              Start Writing
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedStories
