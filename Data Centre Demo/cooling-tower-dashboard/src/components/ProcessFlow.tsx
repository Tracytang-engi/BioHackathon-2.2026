import type { NodeId, SimulationState } from '../types/metrics'

type NodeStatus = 'green' | 'yellow' | 'red'

interface ProcessFlowProps {
  state: SimulationState
  selectedNode: NodeId
  onSelectNode: (id: NodeId) => void
}

interface NodeConfig {
  id: NodeId
  title: string
  subtitle: string
}

const NODES: NodeConfig[] = [
  {
    id: 'node1',
    title: 'Node 1 · Pre-treatment & Quenching',
    subtitle: 'ORP quench & thermal conditioning',
  },
  {
    id: 'node2',
    title: 'Node 2 · Enzyme Stage A – Anti-Biofouling',
    subtitle: 'Thermophilic dispersin B',
  },
  {
    id: 'node3',
    title: 'Node 3 · Enzyme Stage B – Degradation',
    subtitle: 'FAST-PETase + Laccase',
  },
  {
    id: 'node4',
    title: 'Node 4 · Closed-Loop RO Desalination',
    subtitle: 'High-recovery desalination',
  },
]

function getNodeStatus(id: NodeId, state: SimulationState): NodeStatus {
  if (id === 'node1') {
    const orpOut = state.node1.outletORP_mV
    if (orpOut > 650) return 'red'
    if (orpOut >= 200 && orpOut <= 400) return 'green'
    return 'yellow'
  }

  if (id === 'node2') {
    const foulingIndex = state.node2.biofilmRiskIndex
    if (foulingIndex > 70) return 'red'
    if (foulingIndex > 40) return 'yellow'
    return 'green'
  }

  if (id === 'node3') {
    const tocRemoval = state.node3.tocRemovalPercent
    const turbidity = state.node3.turbidityReductionPercent
    if (tocRemoval < 45 || turbidity < 50) return 'red'
    if (tocRemoval < 65 || turbidity < 70) return 'yellow'
    return 'green'
  }

  const saltRejection = state.node4.saltRejectionPercent
  const recovery = state.node4.waterRecoveryPercent
  if (saltRejection < 75 || recovery < 60) return 'red'
  if (saltRejection < 85 || recovery < 70) return 'yellow'
  return 'green'
}

export function ProcessFlow({
  state,
  selectedNode,
  onSelectNode,
}: ProcessFlowProps) {
  return (
    <div>
      <div className="dashboard-section-title">
        <h2>4-Stage Water Treatment Train</h2>
        <div className="dashboard-section-subtitle">
          Interactive process flow · click a node for details
        </div>
      </div>

      <div className="process-flow">
        <div className="process-terminal">
          <div className="process-terminal-title">
            Inlet
          </div>
          <div className="process-terminal-metric">
            {state.node1.inletTemperatureC.toFixed(1)}°C ·{' '}
            {state.node1.inletORP_mV.toFixed(0)} mV ORP
          </div>
        </div>

        <div className="process-connector" />

        {NODES.map((node, index) => {
          const status = getNodeStatus(node.id, state)
          const isSelected = selectedNode === node.id

          let primaryMetric = ''
          let efficiency = ''

          if (node.id === 'node1') {
            primaryMetric = `${state.node1.outletORP_mV.toFixed(0)} mV ORP`
            efficiency = `${state.node1.oxidantNeutralizationEfficiencyPercent.toFixed(0)}% oxidant neutralization`
          } else if (node.id === 'node2') {
            primaryMetric = `${state.node2.deltaP_currentBar.toFixed(2)} bar ΔP`
            efficiency = `${state.node2.epsDegradationPercent.toFixed(0)}% EPS degradation`
          } else if (node.id === 'node3') {
            primaryMetric = `${state.node3.outletTOC_mgL.toFixed(1)} mg/L TOC`
            efficiency = `${state.node3.tocRemovalPercent.toFixed(0)}% TOC removal`
          } else if (node.id === 'node4') {
            primaryMetric = `${state.node4.permeateTDS_mgL.toFixed(0)} mg/L TDS`
            efficiency = `${state.node4.saltRejectionPercent.toFixed(0)}% salt rejection`
          }

          const nodeClassNames = [
            'process-node',
            `process-node--${status}`,
            isSelected ? 'process-node--selected' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div key={node.id} className="process-node-block">
              <button
                type="button"
                className={nodeClassNames}
                onClick={() => onSelectNode(node.id)}
              >
                <div className="process-node-header">
                  <div className="process-node-title">
                    {node.title}
                  </div>
                  <div className="process-node-status-dot" />
                </div>
                <div className="process-node-subtitle">
                  {node.subtitle}
                </div>
                <div className="process-node-metrics">
                  <div className="process-node-metric-primary">
                    {primaryMetric}
                  </div>
                  <div className="process-node-metric-secondary">
                    {efficiency}
                  </div>
                </div>
              </button>

              {index < NODES.length - 1 && <div className="process-connector" />}
            </div>
          )
        })}

        <div className="process-terminal">
          <div className="process-terminal-title">
            Reused Water
          </div>
          <div className="process-terminal-metric">
            {state.node4.waterRecoveryPercent.toFixed(0)}% recovered ·{' '}
            {state.node4.permeateTDS_mgL.toFixed(0)} mg/L TDS
          </div>
        </div>
      </div>
    </div>
  )
}

