import { Link } from 'react-router-dom'

function CTASection({ writeHref }) {
  return (
    <section className="bg-[#F8F5F1] px-4 py-16 dark:bg-[#090909] sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#792449] px-6 py-12 text-center text-white sm:px-10 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F1D8B8]">Your words belong here</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          Every great story starts with a single word.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
          Turn your ideas into stories and share your perspective with the Inkspire community.
        </p>
        <Link
          to={writeHref}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#E8C58A] px-7 py-3 text-sm font-semibold text-[#20182A] transition-colors hover:bg-[#F0D5A7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#792449]"
        >
          Start Writing
        </Link>
      </div>
    </section>
  )
}

export default CTASection
