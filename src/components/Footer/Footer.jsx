import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Logo from '../Logo'

const currentYear = new Date().getFullYear()

function Footer() {
  const authStatus = useSelector((state) => state.auth.status)

  return (
    <footer className="border-t border-slate-200 bg-[#F1EDE8] dark:border-white/10 dark:bg-[#111111]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link to="/" aria-label="Inkspire home" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] dark:focus-visible:ring-[#E8C58A]">
            <Logo width="180px" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
            A welcoming space to discover thoughtful ideas and share stories of your own.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-[#B3B3B3]">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/">Home</Link></li>
            <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/#latest">Latest stories</Link></li>
            {authStatus && <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/all-posts">All posts</Link></li>}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-[#B3B3B3]">Support</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {authStatus ? (
              <>
                <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/all-posts">Manage your posts</Link></li>
                <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/add-post">Write a story</Link></li>
              </>
            ) : (
              <>
                <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/login">Account access</Link></li>
                <li><Link className="text-slate-700 transition-colors hover:text-[#792449] dark:text-[#E0E0E0] dark:hover:text-[#E8C58A]" to="/signup">Create account</Link></li>
              </>
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-[#B3B3B3]">Legal</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-[#B3B3B3]">
            Legal pages are not available yet.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-200/80 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 dark:text-[#B3B3B3] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {currentYear} Inkspire. All rights reserved.</p>
          <p>Stories worth reading. Ideas worth sharing.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
