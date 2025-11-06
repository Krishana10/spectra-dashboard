import React from 'react'
import { Search, Bell } from 'lucide-react'

export default function Topbar(){
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-semibold">Overview</h2>
        <div className="text-sm text-muted">Welcome back — here's your summary</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <input placeholder="Search here..." className="px-3 py-2 rounded-lg bg-white/4 focus:outline-none w-60 text-sm" />
          <Search className="absolute right-2 top-2 text-muted" size={16} />
        </div>
        <button className="p-2 rounded-lg bg-white/2">
          <Bell size={18} />
        </button>
        <img src="https://i.pravatar.cc/40" alt="avatar" className="w-10 h-10 rounded-full" />
      </div>
    </div>
  )
}
