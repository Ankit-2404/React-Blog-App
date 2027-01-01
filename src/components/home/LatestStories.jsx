import BlogCard from './BlogCard'
import { Link } from 'react-router-dom'

function LatestStories({
  posts,
  loading,
  error,
  hasMore,
  loadingMore,
  moreError,
  onLoadMore,
  onRetry,
  writeHref,
}) {
  return (
    <section id="latest" aria-labelledby="latest-heading" className="scroll-mt-24 bg-white py-16 dark:bg-[#111111] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#792449] dark:text-[#E8C58A]">Fresh from the community</p>
          <h2 id="latest-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F1F5] sm:text-4xl">
            Latest Stories
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-[#B3B3B3]">
            New voices, new ideas, and fresh perspectives to explore.
          </p>
        </div>

        {loading ? (
          <div aria-label="Loading stories" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-80 animate-pulse rounded-2xl bg-slate-100 dark:bg-[#181818]" />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-slate-200 bg-[#F8F5F1] px-6 py-10 text-center dark:border-white/10 dark:bg-[#181818]">
            <h3 className="font-serif text-2xl font-semibold text-slate-900 dark:text-[#F4F1F5]">
              Stories are unavailable right now.
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
              Please try again in a moment.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-6 min-h-11 rounded-full bg-[#792449] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#641D3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181818]"
            >
              Try Again
            </button>
          </div>
        ) : posts.length > 0 ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.$id} post={post} />
              ))}
            </div>
            {moreError && (
              <p role="alert" className="mt-6 text-center text-sm text-[#792449] dark:text-[#E8C58A]">
                More stories could not be loaded. You can try again below.
              </p>
            )}
            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={onLoadMore}
                  disabled={loadingMore}
                  className="min-h-12 rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#792449] hover:text-[#792449] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:border-white/20 dark:text-[#F4F1F5] dark:hover:border-[#E8C58A] dark:hover:text-[#E8C58A] dark:focus-visible:ring-[#E8C58A] dark:focus-visible:ring-offset-[#111111]"
                >
                  {loadingMore ? 'Loading stories…' : moreError ? 'Try Loading More' : 'Load More Stories'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-[#F8F5F1] px-6 py-12 text-center dark:border-white/10 dark:bg-[#181818] sm:px-10 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#792449] dark:text-[#E8C58A]">A blank page, full of possibility</p>
            <h3 className="mx-auto mt-4 max-w-2xl font-serif text-2xl font-semibold text-slate-950 dark:text-[#F4F1F5] sm:text-3xl">
              Your next favourite story is waiting to be written.
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 dark:text-[#B3B3B3] sm:text-base">
              Be the first to share an idea, tell a story, or inspire someone.
            </p>
            <Link
              to={writeHref}
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#792449] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#641D3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181818]"
            >
              Write the First Story
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default LatestStories
