import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { generateForecastData } from '../simulation/forecast'

const ANIMATION_INTERVAL_MS = 80

interface ForecastChartProps {
  expanded: boolean
  onToggle: () => void
}

export function ForecastChart({ expanded, onToggle }: ForecastChartProps) {
  const [visibleHours, setVisibleHours] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const fullData = useMemo(() => generateForecastData(), [expanded])
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const maxIndex = fullData.length > 0 ? fullData.length - 1 : 0

  useEffect(() => {
    if (!expanded) return

    setVisibleHours(0)

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    intervalRef.current = setInterval(() => {
      setVisibleHours((h) => {
        if (h >= maxIndex) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
          return maxIndex
        }
        return h + 1
      })
    }, ANIMATION_INTERVAL_MS)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [expanded, replayKey, maxIndex])

  const visibleData = fullData.slice(0, visibleHours + 1)
  const isComplete = visibleHours >= maxIndex

  const buttonLabel = expanded ? 'Hide Forecast' : 'Show 30-Day Forecast'

  return (
    <div className="forecast-block">
      <div className="forecast-header">
        <button
          type="button"
          className="comparison-toggle-button"
          onClick={onToggle}
        >
          {buttonLabel}
        </button>
      </div>

      {expanded && (
        <div className="forecast-chart-container">
          <div className="forecast-chart-title">
            30 天 TOC 预期对比 · 处理后 vs 不处理
          </div>
          <div className="forecast-chart-inner">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={visibleData}
                margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
              >
                <CartesianGrid
                  stroke="rgba(148,163,184,0.18)"
                  vertical={false}
                />
                <XAxis
                  dataKey="hour"
                  type="number"
                  domain={[0, 30 * 24]}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => (value / 24).toFixed(0)}
                  label={{
                    value: '时间 (天)',
                    position: 'insideBottom',
                    offset: -4,
                    fill: '#9ca3af',
                    fontSize: 11,
                  }}
                />
                <YAxis
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 160]}
                  label={{
                    value: 'TOC (mg/L)',
                    angle: -90,
                    position: 'insideLeft',
                    fill: '#9ca3af',
                    fontSize: 11,
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    border: '1px solid rgba(148,163,184,0.4)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value: unknown, name?: string) => [
                    `${value} mg/L`,
                    name === 'withTreatment' ? '处理后预期' : '不处理',
                  ]}
                  labelFormatter={(label) => {
                    const hours = Number(label)
                    const days = hours / 24
                    return `${days.toFixed(1)} 天 (${hours} h)`
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: 12 }}
                  formatter={(value) =>
                    value === 'withTreatment' ? '处理后预期' : '不处理'
                  }
                  iconType="line"
                  iconSize={10}
                />
                <Line
                  type="monotone"
                  dataKey="withTreatment"
                  name="withTreatment"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ r: 2, fill: '#22c55e' }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="withoutTreatment"
                  name="withoutTreatment"
                  stroke="#f97373"
                  strokeWidth={2}
                  dot={{ r: 2, fill: '#f97373' }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          {isComplete && (
            <div className="forecast-replay-row">
              <button
                type="button"
                className="forecast-replay-button"
                onClick={() => setReplayKey((k) => k + 1)}
              >
                Replay
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
