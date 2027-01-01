import { useState } from 'react'
import Container from '../container/Container'
import Logo from '../Logo'
import LogoutBtn from './LogoutBtn'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header({ theme, onToggleTheme }) {
  const authStatus = useSelector((state) => state.auth.status)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navItems = authStatus
    ? [
        { name: 'Home', to: '/' },
        { name: 'All Posts', to: '/all-posts' },
        { name: 'Add Post', to: '/add-post' },
      ]
    : [
        { name: 'Home', to: '/' },
        { name: 'Login', to: '/login' },
        { name: 'Signup', to: '/signup' },
      ]

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#111111]/95">
      <Container>
        <div className="flex min-h-18 items-center justify-between gap-4">
          <Link to="/" aria-label="Inkspire home" onClick={closeMenu} className="shrink-0">
          <Logo width="180px" />
          </Link>

          <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] dark:border-white/15 dark:text-[#F4F1F5] dark:hover:bg-white/5 dark:focus-visible:ring-[#E8C58A] md:hidden"
          >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            {mobileOpen ? (
              <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
          </button>

          <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${mobileOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-slate-200 bg-white px-4 py-4 shadow-lg dark:border-white/10 dark:bg-[#111111] md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:md:bg-transparent`}
          >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 md:flex-row md:items-center md:gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                onClick={closeMenu}
                className="rounded-full px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#792449] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] dark:text-[#E0E0E0] dark:hover:bg-white/5 dark:hover:text-[#E8C58A] dark:focus-visible:ring-[#E8C58A]"
              >
                {item.name}
              </Link>
            ))}
            {authStatus && (
              <div className="md:ml-1">
                <LogoutBtn />
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                onToggleTheme()
                closeMenu()
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'dark'}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] dark:border-white/15 dark:text-[#F4F1F5] dark:hover:bg-white/5 dark:focus-visible:ring-[#E8C58A] md:ml-2 md:mt-0"
            >
              {theme === 'dark' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <circle cx="12" cy="12" r="4" />
                  <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                </svg>
              )}
            </button>
          </div>
          </nav>
        </div>
      </Container>
    </header>
  )
}

export default Header
