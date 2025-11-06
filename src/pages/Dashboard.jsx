import React from 'react'
import Card from '../components/Card'
import SalesChart from '../components/Charts/SalesChart'
import LineAnalytics from '../components/Charts/LineAnalytics'
import ActivityChart from '../components/Charts/ActivityChart'

const invoices = [
  {name:'Arlene McCoy', date:'31 Aug 2023', amount:'$3,230.2', status:'Paid'},
  {name:'Jacob Jones', date:'30 Aug 2023', amount:'$5,630.5', status:'Unpaid'},
  {name:'Marvin Butcher', date:'30 Aug 2023', amount:'$4,230.0', status:'Paid'},
  {name:'Ralph Edwards', date:'29 Aug 2023', amount:'$3,082.2', status:'Paid'},
]

export default function Dashboard(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="md:col-span-2 lg:col-span-1">
        <Card>
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <div className="text-sm text-muted">Profit</div>
              <div className="text-3xl font-semibold mt-2">$12,895.5</div>
              <div className="text-xs text-green-400 mt-1">+14% Since last week</div>
            </div>
            <div className="w-28 h-28 bg-gradient-to-br from-purple-100/10 to-primary/10 rounded-xl flex items-center justify-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="opacity-90"><rect x="2" y="3" width="20" height="14" rx="2" fill="#7c5cff"/><path d="M6 17h12" stroke="#fff" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">Sales Report</div>
              <div className="text-xs text-muted">Week</div>
            </div>
          </div>
          <SalesChart />
        </Card>
      </div>

      <div>
        <Card>
          <div className="text-sm text-muted">Analytical AI</div>
          <div className="text-xs text-muted">September 2023</div>
          <LineAnalytics />
        </Card>
      </div>

      <div className="md:col-span-2 lg:col-span-2">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold">Invoices</div>
            <div className="text-xs text-muted">3,251 invoices</div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-muted text-xs text-left">
                <tr>
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv,i)=>(
                  <tr key={i} className="border-t border-white/3">
                    <td className="py-3">{inv.name}</td>
                    <td className="py-3 text-muted">{inv.date}</td>
                    <td className="py-3">{inv.amount}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${inv.status==='Paid' ? 'bg-green-900 text-green-300' : 'bg-amber-900 text-amber-300'}`}>{inv.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Activity</div>
              <div className="text-xs text-muted">+13% Since last week</div>
            </div>
            <div className="w-36 h-36">
              <ActivityChart />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted">
            <div>Transactions <div className="text-white">452</div></div>
            <div>Payouts <div className="text-white">412</div></div>
            <div>Sales <div className="text-white">715</div></div>
            <div>Reports <div className="text-white">128</div></div>
          </div>
        </Card>
      </div>

      <div>
        <Card>
          <div className="text-sm font-semibold">User Summary</div>
          <div className="mt-3 text-sm text-muted">Active users, conversion, and KPIs.</div>
          <div className="mt-4">
            <div className="text-2xl font-semibold">4,321</div>
            <div className="text-xs text-green-400">+4.8% this month</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
