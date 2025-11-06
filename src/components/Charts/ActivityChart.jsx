import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  {name:'Transactions', value: 452},
  {name:'Payouts', value: 412},
  {name:'Sales', value: 715},
  {name:'Reports', value: 128},
]
const colors = ['#7c5cff','#f97316','#10b981','#60a5fa']

export default function ActivityChart(){
  return (
    <div style={{width:'100%', height:160}}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} innerRadius={38} outerRadius={60} dataKey="value" startAngle={90} endAngle={-270}>
            {data.map((_,i)=>(<Cell key={i} fill={colors[i%colors.length]} />))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
