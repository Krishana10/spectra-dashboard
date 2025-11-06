import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  {name:'Sun', value: 4000},
  {name:'Mon', value: 3000},
  {name:'Tue', value: 2000},
  {name:'Wed', value: 2780},
  {name:'Thu', value: 18900},
  {name:'Fri', value: 2390},
  {name:'Sat', value: 3490},
]

export default function SalesChart(){
  return (
    <div style={{width:'100%', height:140}}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#9aa3a8" />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="value" fill="#7c5cff" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
