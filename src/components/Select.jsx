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
        className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-black outline-none duration-200 focus:bg-gray-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900 ${className}`}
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
