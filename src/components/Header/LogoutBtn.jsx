import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'
function LogoutBtn() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const logoutHandler = () =>{
       authService.logout().then(()=>{
        dispatch(logout())
        navigate("/", { replace: true })
       })
  }
  return (
    <button
      type="button"
      className="min-h-10 rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#792449] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] dark:text-[#E0E0E0] dark:hover:bg-white/5 dark:hover:text-[#E8C58A] dark:focus-visible:ring-[#E8C58A]"
      onClick={logoutHandler}
    >
      Logout
    </button>
  )
}

export default LogoutBtn
