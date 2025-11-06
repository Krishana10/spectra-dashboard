import React from 'react'
export default function Card({children, className=''}) {
  return (
    <div className={`p-4 rounded-2xl bg-[#16181b] border border-white/6 shadow-soft ${className}`}>
      {children}
    </div>
  )
}
