'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { TrendingUp } from 'lucide-react'
import styles from './Dashboard.module.css'

interface DailyData {
  date: string
  again: number
  hard: number
  good: number
}

interface WeeklyChartProps {
  data: DailyData[]
}

const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

export default function WeeklyChart({ data }: WeeklyChartProps) {
  const formattedData = data.map((item) => {
    const d = new Date(item.date)
    const dayLabel = dayNames[d.getDay()] || item.date
    return {
      name: dayLabel,
      Quên: item.again,
      Khó: item.hard,
      Dễ: item.good,
    }
  })

  const hasData = data.some((d) => d.again > 0 || d.hard > 0 || d.good > 0)

  return (
    <div className={styles.chartCard}>
      <div className={styles.cardTitle}>
        <TrendingUp size={18} strokeWidth={1.5} color="var(--accent)" />
        <span>Tiến độ 7 ngày qua</span>
      </div>

      {!hasData ? (
        <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
          Chưa có dữ liệu ôn tập trong 7 ngày qua. Hãy bắt đầu phiên ôn tập đầu tiên!
        </div>
      ) : (
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} allowDecimals={false} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-md)',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              <Bar dataKey="Quên" stackId="a" fill="var(--color-again)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Khó" stackId="a" fill="var(--color-hard)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Dễ" stackId="a" fill="var(--color-good)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
