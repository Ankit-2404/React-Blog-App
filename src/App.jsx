import { Suspense, useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Outlet } from 'react-router-dom'
import { login, logout } from './store/authSlice'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import authService from './appwrite/auth'

import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(() => (
    localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  ))
  const dispatch = useDispatch()

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  return !loading ? (
    <div className={`min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#090909] dark:text-[#F5F5F5] ${theme === 'dark' ? 'dark' : ''}`}>
      <div className='flex min-h-screen w-full flex-col'>
        <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <main className='flex-1'>
          <Suspense fallback={<div role="status" className="px-4 py-16 text-center text-sm text-slate-600 dark:text-[#B3B3B3]">Loading page…</div>}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
