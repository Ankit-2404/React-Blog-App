const topics = [
  'Technology',
  'Programming',
  'Web Development',
  'Artificial Intelligence',
  'Lifestyle',
  'Education',
  'Creativity',
]

function TopicSection() {
  return (
    <section aria-labelledby="topics-heading" className="bg-white py-16 dark:bg-[#111111] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#792449] dark:text-[#E8C58A]">Find your next read</p>
          <h2 id="topics-heading" className="mt-3 font-serif text-3xl font-semibold text-slate-950 dark:text-[#F4F1F5] sm:text-4xl">
            Explore by Topics
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-[#B3B3B3]">
            Find stories that match your curiosity, then explore the latest writing from the community.
          </p>
        </div>
        <nav aria-label="Browse story topics" className="mt-8 flex flex-wrap gap-3">
          {topics.map((topic) => (
            <a
              key={topic}
              href="#latest"
              aria-label={`${topic}: jump to the latest stories`}
              className="rounded-full border border-slate-200 bg-[#F8F5F1] px-5 py-3 text-sm font-medium text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-[#792449]/50 hover:bg-white hover:text-[#792449] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:border-white/10 dark:bg-[#181818] dark:text-[#E0E0E0] dark:hover:border-[#E8C58A]/60 dark:hover:bg-[#252525] dark:hover:text-[#E8C58A] dark:focus-visible:ring-[#E8C58A] dark:focus-visible:ring-offset-[#111111]"
            >
              {topic}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

export default TopicSection
