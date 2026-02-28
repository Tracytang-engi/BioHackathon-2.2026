import type { NodeId, SimulationState } from '../types/metrics'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface NodeDetailsProps {
  state: SimulationState
  selectedNode: NodeId
}

export function NodeDetails({ state, selectedNode }: NodeDetailsProps) {
  if (selectedNode === 'node1') {
    const { inletTemperatureC, inletORP_mV, outletORP_mV, oxidantNeutralizationEfficiencyPercent } =
      state.node1

    return (
      <div className="node-details">
        <div className="dashboard-section-title">
          <h2>Node 1 · Pre-treatment & Quenching</h2>
          <div className="dashboard-section-subtitle">
            Inlet stabilization, ORP quenching and oxidant neutralization
          </div>
        </div>

        <div className="node-details-grid node-details-grid--two">
          <div className="metric-card-group">
            <div className="metric-card">
              <div className="metric-label">
                Inlet Temperature
              </div>
              <div className="metric-primary">
                {inletTemperatureC.toFixed(1)} <span className="metric-unit">°C</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Inlet ORP
              </div>
              <div className="metric-primary">
                {inletORP_mV.toFixed(0)} <span className="metric-unit">mV</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Outlet ORP
              </div>
              <div className="metric-primary">
                {outletORP_mV.toFixed(0)} <span className="metric-unit">mV</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Oxidant Neutralization
              </div>
              <div className="metric-primary">
                {oxidantNeutralizationEfficiencyPercent.toFixed(0)}
                <span className="metric-unit">%</span>
              </div>
            </div>
          </div>

          <div className="metric-card metric-card--comparison">
            <div className="metric-label">
              ORP Quench Profile
            </div>
            <div className="orp-bars">
              <div className="orp-bar">
                <span className="orp-bar-label">
                  Inlet ORP
                </span>
                <div className="orp-bar-track">
                  <div
                    className="orp-bar-fill orp-bar-fill--inlet"
                    style={{ width: `${Math.min(inletORP_mV / 10, 100)}%` }}
                  />
                </div>
                <span className="orp-bar-value">
                  {inletORP_mV.toFixed(0)} mV
                </span>
              </div>
              <div className="orp-bar">
                <span className="orp-bar-label">
                  Outlet ORP
                </span>
                <div className="orp-bar-track">
                  <div
                    className="orp-bar-fill orp-bar-fill--outlet"
                    style={{ width: `${Math.min(outletORP_mV / 10, 100)}%` }}
                  />
                </div>
                <span className="orp-bar-value">
                  {outletORP_mV.toFixed(0)} mV
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedNode === 'node2') {
    const { deltaP_currentBar, deltaP_history, biofilmRiskIndex, epsDegradationPercent } =
      state.node2

    return (
      <div className="node-details">
        <div className="dashboard-section-title">
          <h2>Node 2 · Enzyme Stage A – Anti-Biofouling</h2>
          <div className="dashboard-section-subtitle">
            Thermophilic dispersin B · ΔP and biofilm risk monitoring
          </div>
        </div>

        <div className="node-details-grid node-details-grid--two">
          <div className="metric-card-group">
            <div className="metric-card">
              <div className="metric-label">
                Current ΔP
              </div>
              <div className="metric-primary">
                {deltaP_currentBar.toFixed(2)} <span className="metric-unit">bar</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Biofilm Risk Index
              </div>
              <div className="metric-primary">
                {biofilmRiskIndex.toFixed(0)}
                <span className="metric-unit">/100</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                EPS Degradation
              </div>
              <div className="metric-primary">
                {epsDegradationPercent.toFixed(0)}
                <span className="metric-unit">%</span>
              </div>
            </div>
          </div>

          <div className="metric-card metric-card--chart">
            <div className="metric-label">
              ΔP Time Series
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={170}>
                <LineChart data={deltaP_history}>
                  <CartesianGrid
                    stroke="rgba(148,163,184,0.18)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="tick"
                    tick={false}
                    axisLine={false}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid rgba(148,163,184,0.4)',
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    labelFormatter={() => ''}
                    formatter={(value: unknown) => [`${value as number} bar`, 'ΔP']}
                  />
                  <Line
                    type="monotone"
                    dataKey="valueBar"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedNode === 'node3') {
    const {
      inletTOC_mgL,
      outletTOC_mgL,
      tocRemovalPercent,
      turbidityReductionPercent,
      microplasticIndex,
    } = state.node3

    return (
      <div className="node-details">
        <div className="dashboard-section-title">
          <h2>Node 3 · Enzyme Stage B – Degradation</h2>
          <div className="dashboard-section-subtitle">
            FAST-PETase + Laccase · organics, turbidity and microplastics
          </div>
        </div>

        <div className="node-details-grid node-details-grid--two">
          <div className="metric-card-group">
            <div className="metric-card">
              <div className="metric-label">
                Inlet TOC
              </div>
              <div className="metric-primary">
                {inletTOC_mgL.toFixed(1)}
                <span className="metric-unit"> mg/L</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Outlet TOC
              </div>
              <div className="metric-primary">
                {outletTOC_mgL.toFixed(1)}
                <span className="metric-unit"> mg/L</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                TOC Removal
              </div>
              <div className="metric-primary">
                {tocRemovalPercent.toFixed(0)}
                <span className="metric-unit">%</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Turbidity Reduction
              </div>
              <div className="metric-primary">
                {turbidityReductionPercent.toFixed(0)}
                <span className="metric-unit">%</span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-label">
                Microplastic Indicator
              </div>
              <div className="metric-primary">
                {microplasticIndex.toFixed(0)}
                <span className="metric-unit">/100</span>
              </div>
            </div>
          </div>

          <div className="metric-card metric-card--comparison">
            <div className="metric-label">
              Before / After Treatment
            </div>
            <div className="before-after-grid">
              <div className="before-after-card before-after-card--before">
                <div className="before-after-label">
                  Before (Inlet)
                </div>
                <div className="before-after-primary">
                  {inletTOC_mgL.toFixed(1)} mg/L TOC
                </div>
                <div className="before-after-secondary">
                  100% turbidity reference
                </div>
              </div>
              <div className="before-after-card before-after-card--after">
                <div className="before-after-label">
                  After (Outlet)
                </div>
                <div className="before-after-primary">
                  {outletTOC_mgL.toFixed(1)} mg/L TOC
                </div>
                <div className="before-after-secondary">
                  {turbidityReductionPercent.toFixed(0)}% turbidity reduction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const { inletTDS_mgL, permeateTDS_mgL, saltRejectionPercent, flowRate_m3h, waterRecoveryPercent } =
    state.node4

  const desalData = [
    { label: 'Inlet', tds: inletTDS_mgL },
    { label: 'Permeate', tds: permeateTDS_mgL },
  ]

  const recoveryData = [
    { label: 'Recovery', value: waterRecoveryPercent },
  ]

  return (
    <div className="node-details">
      <div className="dashboard-section-title">
        <h2>Node 4 · Closed-Loop RO Desalination</h2>
        <div className="dashboard-section-subtitle">
          Desalination performance, flow rate and water recovery
        </div>
      </div>

      <div className="node-details-grid node-details-grid--two">
        <div className="metric-card-group">
          <div className="metric-card">
            <div className="metric-label">
              Inlet TDS
            </div>
            <div className="metric-primary">
              {inletTDS_mgL.toFixed(0)}
              <span className="metric-unit"> mg/L</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">
              Permeate TDS
            </div>
            <div className="metric-primary">
              {permeateTDS_mgL.toFixed(0)}
              <span className="metric-unit"> mg/L</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">
              Salt Rejection
            </div>
            <div className="metric-primary">
              {saltRejectionPercent.toFixed(0)}
              <span className="metric-unit">%</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">
              Flow Rate
            </div>
            <div className="metric-primary">
              {flowRate_m3h.toFixed(0)}
              <span className="metric-unit"> m³/h</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">
              Water Recovery
            </div>
            <div className="metric-primary">
              {waterRecoveryPercent.toFixed(0)}
              <span className="metric-unit">%</span>
            </div>
          </div>
        </div>

        <div className="metric-card metric-card--chart">
          <div className="metric-label">
            Desalination Efficiency
          </div>
          <div className="chart-row">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={desalData}>
                  <CartesianGrid
                    stroke="rgba(148,163,184,0.18)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid rgba(148,163,184,0.4)',
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    formatter={(value: unknown) => [`${value as number} mg/L`, 'TDS']}
                  />
                  <Bar
                    dataKey="tds"
                    radius={[6, 6, 0, 0]}
                    fill="#38bdf8"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={recoveryData}>
                  <defs>
                    <linearGradient id="recoveryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(148,163,184,0.18)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#9ca3af', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid rgba(148,163,184,0.4)',
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    formatter={(value: unknown) => [`${value as number}%`, 'Recovery']}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#22c55e"
                    strokeWidth={2}
                    fill="url(#recoveryGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

