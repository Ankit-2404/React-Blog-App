import React from 'react'

function Button( {
    children,
    type = 'button',
    bgColor = 'bg-[#641F3D] hover:bg-[#79284B]',
    textColor = 'text-white',
    className = '',
    ...props
}){
  return (
    <button type={type} className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props}>
        {children}
    </button>
  )
}

export default Button
