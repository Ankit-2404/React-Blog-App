import React, {useId} from 'react'

function Select({
    options,
    label,
    className ="",
    ...props
}, ref) {
   const id = useId()
  return (
    <div className='w-full'>
       {label && <label htmlFor={id} className='inline-block mb-1 pl-1'>{label}</label>}
       <select
       {...props}
       id = {id}
       ref = {ref}
        className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-black outline-none duration-200 focus:bg-gray-50 dark:border-[#3A3A3A] dark:bg-[#111111] dark:text-[#F5F5F5] dark:focus:bg-[#111111] ${className}`}
       >
        {options?.map((option) =>(
            <option key={option} value={option}>
                {option}
            </option>
        ))}
       </select>
    </div>
  )
}

export default React.forwardRef(Select)
