import { memo } from 'react'
import { Link } from 'react-router-dom'
import appwriteService from '../../appwrite/config'

function getExcerpt(content) {
  if (!content) return ''

  const text = new DOMParser()
    .parseFromString(content, 'text/html')
    .body.textContent
    ?.replace(/\s+/g, ' ')
    .trim()

  if (!text) return ''
  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}...` : text
}

const BlogCard = memo(function BlogCard({ post }) {
  const excerpt = getExcerpt(post.content)
  const publishedAt = post.$createdAt
    ? new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(post.$createdAt))
    : null

  return (
    <article className="h-full">
      <Link
        to={`/post/${post.$id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-[#792449]/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-4 dark:border-white/10 dark:bg-[#181818] dark:hover:border-[#E8C58A]/50 dark:focus-visible:ring-[#E8C58A] dark:focus-visible:ring-offset-[#090909]"
      >
        <div className="aspect-16/10 overflow-hidden bg-slate-200 dark:bg-[#111111]">
          <img
            src={appwriteService.getFileView(post.featuredImage)}
            alt={post.title}
            width="1200"
            height="750"
            loading="lazy"
            fetchPriority="auto"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#792449] dark:text-[#E8C58A]">
            <span>Story</span>
            {publishedAt && (
              <>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />
                <time dateTime={post.$createdAt} className="font-medium normal-case tracking-normal text-slate-500 dark:text-[#B3B3B3]">
                  {publishedAt}
                </time>
              </>
            )}
          </div>
          <h3 className="line-clamp-2 min-h-12 font-serif text-xl font-semibold leading-tight text-slate-900 transition-colors group-hover:text-[#792449] dark:text-[#F4F1F5] dark:group-hover:text-[#E8C58A]">
            {post.title}
          </h3>
          {excerpt && (
            <p className="mt-3 line-clamp-3 min-h-18 text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
              {excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#792449] dark:text-[#E8C58A]">
            Read story
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>
    </article>
  )
})

export default BlogCard
