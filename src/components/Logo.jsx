import React from 'react'

function Logo({width = '180px'}) {
  return (
    <div style={{ width }} className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-9 w-9 shrink-0"
        fill="none"
      >
        <rect width="32" height="32" rx="9" fill="#5A1838" />
        <path
          d="M6.5 12.5c2.7-.7 5.8-.2 9.5 1.7v10c-3.4-1.7-6.5-2.2-9.5-1.4v-10.3Zm19 0c-2.7-.7-5.8-.2-9.5 1.7v10c3.4-1.7 6.5-2.2 9.5-1.4v-10.3Z"
          fill="#F7F0E7"
          stroke="#F7F0E7"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path d="m17 5.5 7 7-7.1 7.1-3.5-3.5L17 5.5Z" fill="#D8B775" stroke="#5A1838" strokeLinejoin="round" strokeWidth="1" />
        <path d="m17 16.6-1.6 5.2 5.2-1.6" fill="#D8B775" />
        <circle cx="17.3" cy="13.1" r="1" fill="#5A1838" />
      </svg>
      <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-slate-900 dark:text-white">
        Velvet <span className="text-[#7A294A] dark:text-[#E3BC7A]">Ink</span>
      </span>
    </div>
  )
}

export default Logo
