import React from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import { Link} from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header({ theme, onToggleTheme }) {
    const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,   //login btn tab dikhana hai jab user active (logged in) na ho
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,    //signup btn tab dikhana hai jab user active (logged in) na ho
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]
  return (
    <header className='border-b border-slate-200 bg-white py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900'>
      <Container>
        <nav className='flex'>
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='180px' />

              </Link>
          </div>
          <ul className='ml-auto flex items-center gap-1'>
            {navItems.map((item) =>    //humne nav items par loop laga diya hai
            item.active ? (            // checking user is active(logged in) if yes than this 
              <li key={item.name}>
                <button
                onClick={() => navigate(item.slug)}
                className='inline-bock rounded-full px-6 py-2 duration-200 hover:bg-blue-100 dark:hover:bg-slate-800'
                >{item.name}</button>
              </li>
            ) : null                 // if not than this
            )}
            {authStatus && (      //if authStatus true nahi hai to logout btn show kar do
              <li>
                <LogoutBtn />         
              </li>
            )}
            <li>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                aria-pressed={theme === 'dark'}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A294A] dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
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
            </li>
          </ul>
        </nav>
        </Container>
    </header>
  )
}

export default Header
