import type { GlobalMetrics } from '../types/metrics'
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
} from 'recharts'

interface TopOverviewProps {
  global: GlobalMetrics
}

export function TopOverview({ global }: TopOverviewProps) {
  const {
    coolingWaterRiskScore,
    systemStatus,
    totalOrganicRemovalPercent,
    saltReductionPercent,
    waterReuseEfficiencyPercent,
    biofoulingRiskLevel,
  } = global

  const riskColor =
    coolingWaterRiskScore < 40
      ? '#22c55e'
      : coolingWaterRiskScore < 70
        ? '#fbbf24'
        : '#f97373'

  const statusClass =
    systemStatus === 'Stable'
      ? 'status-pill status-pill--stable'
      : systemStatus === 'Warning'
        ? 'status-pill status-pill--warning'
        : 'status-pill status-pill--critical'

  const bioTagClass =
    biofoulingRiskLevel === 'Low'
      ? 'tag-pill tag-pill--low'
      : biofoulingRiskLevel === 'Medium'
        ? 'tag-pill tag-pill--medium'
        : 'tag-pill tag-pill--high'

  const riskData = [
    {
      name: 'Risk',
      value: coolingWaterRiskScore,
      fill: riskColor,
    },
  ]

  return (
    <>
      <div className="dashboard-section-title">
        <h2>Cooling Tower Water Intelligence</h2>
        <div className="dashboard-section-subtitle">
          Real-time environmental performance snapshot
        </div>
      </div>

      <div className="top-grid">
        <div className="risk-gauge-card">
          <div className="risk-gauge-header">
            <div>
              <div className="risk-gauge-title">
                Cooling Water Risk Score
              </div>
              <div className="risk-score-label">
                0 = low risk · 100 = critical
              </div>
            </div>
            <div className={statusClass}>
              <span className="status-dot" />
              <span>{systemStatus}</span>
            </div>
          </div>

          <div className="risk-gauge-inner">
            <div className="risk-gauge-chart">
              <RadialBarChart
                data={riskData}
                innerRadius="70%"
                outerRadius="100%"
                startAngle={220}
                endAngle={-40}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  dataKey="value"
                  tick={false}
                />
                <RadialBar dataKey="value" />
              </RadialBarChart>
            </div>

            <div className="risk-meta">
              <div className="risk-score-value">
                {coolingWaterRiskScore.toFixed(0)}
              </div>
              <div className="risk-meta-row">
                <span>Biofouling risk</span>
                <span className="risk-meta-value">
                  <span className={bioTagClass}>
                    {biofoulingRiskLevel}
                  </span>
                </span>
              </div>
              <div className="risk-meta-row">
                <span>Organic load</span>
                <span className="risk-meta-value">
                  {totalOrganicRemovalPercent.toFixed(0)}% removed
                </span>
              </div>
              <div className="risk-meta-row">
                <span>Desalination</span>
                <span className="risk-meta-value">
                  {saltReductionPercent.toFixed(0)}% salt reduction
                </span>
              </div>
              <div className="risk-meta-row">
                <span>Reuse performance</span>
                <span className="risk-meta-value">
                  {waterReuseEfficiencyPercent.toFixed(0)}% water reuse
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-title">
              Total Organic Removal
            </div>
            <div className="kpi-main">
              <span className="kpi-value">
                {totalOrganicRemovalPercent.toFixed(1)}
              </span>
              <span className="kpi-unit">
                %
              </span>
            </div>
            <div className="kpi-sub">
              Combined enzymatic + physico-chemical removal
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-title">
              Salt Reduction
            </div>
            <div className="kpi-main">
              <span className="kpi-value">
                {saltReductionPercent.toFixed(1)}
              </span>
              <span className="kpi-unit">
                %
              </span>
            </div>
            <div className="kpi-sub">
              Closed-loop RO desalination performance
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-title">
              Water Reuse Efficiency
            </div>
            <div className="kpi-main">
              <span className="kpi-value">
                {waterReuseEfficiencyPercent.toFixed(1)}
              </span>
              <span className="kpi-unit">
                %
              </span>
            </div>
            <div className="kpi-sub">
              Fraction of cooling water looped back
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-title">
              Biofouling Risk Level
            </div>
            <div className="kpi-main">
              <span className={bioTagClass}>
                {biofoulingRiskLevel}
              </span>
            </div>
            <div className="kpi-sub">
              Driven by ΔP trend and EPS degradation
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

