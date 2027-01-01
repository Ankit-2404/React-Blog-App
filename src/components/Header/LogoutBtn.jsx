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
    className='inline-bock rounded-full px-6 py-2 duration-200 hover:bg-blue-100 dark:hover:bg-slate-800'
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn
