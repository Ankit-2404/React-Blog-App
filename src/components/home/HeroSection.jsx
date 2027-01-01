import { Link } from 'react-router-dom'

function HeroSection({ writeHref }) {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-[#F8F5F1] dark:border-white/10 dark:bg-[#090909]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#792449] dark:text-[#E8C58A]">
            The Inkspire journal
          </p>
          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 dark:text-[#F4F1F5] sm:text-5xl lg:text-6xl">
            Stories worth reading.
            <span className="mt-2 block text-[#792449] dark:text-[#E8C58A]">
              Ideas worth sharing.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-[#B3B3B3] sm:text-lg sm:leading-8">
            Discover fresh perspectives, explore new ideas, and share your own stories with the world.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#latest"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#792449] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#641D3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#090909]"
            >
              Explore Stories
            </a>
            <Link
              to={writeHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#792449] hover:text-[#792449] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:border-white/20 dark:text-[#F4F1F5] dark:hover:border-[#E8C58A] dark:hover:text-[#E8C58A] dark:focus-visible:ring-[#E8C58A] dark:focus-visible:ring-offset-[#090909]"
            >
              Start Writing
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-4xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#111111] sm:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#792449]/15 dark:border-[#E8C58A]/20" />
          <div className="absolute -right-5 -top-9 h-64 w-64 rounded-full border border-[#792449]/15 dark:border-[#E8C58A]/20" />
          <div className="relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 p-6 dark:border-white/10 sm:p-8">
            <div className="flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-[#B3B3B3]">
              <span>Inkspire</span>
              <span>Read · Reflect · Write</span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <span className="font-serif text-[10rem] leading-[0.75] text-[#792449] dark:text-[#E8C58A] sm:text-[13rem]">I</span>
              <div className="mb-1 h-24 w-24 rounded-full border border-[#E8C58A]/60 bg-[#E8C58A]/10 sm:h-32 sm:w-32" />
            </div>
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-slate-300 dark:bg-white/20" />
              <span className="font-serif text-sm italic text-slate-600 dark:text-[#B3B3B3]">A space for thoughtful words</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
