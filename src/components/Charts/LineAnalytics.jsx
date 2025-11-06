import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const data = Array.from({length:30}).map((_,i)=>({x: i+1, y: Math.round(1000 + Math.sin(i/4)*400 + i*20)}))

export default function LineAnalytics(){
  return (
    <div style={{width:'100%', height:160}}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="x" stroke="#9aa3a8" />
          <YAxis hide />
          <Tooltip />
          <Line type="monotone" dataKey="y" stroke="#7c5cff" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
