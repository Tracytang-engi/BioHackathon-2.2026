import { useState } from 'react'
import { DashboardShell } from './components/layout/DashboardShell'
import { TopOverview } from './components/TopOverview'
import { ProcessFlow } from './components/ProcessFlow'
import { NodeDetails } from './components/NodeDetails'
import { ComparisonTable } from './components/ComparisonTable'
import { ForecastChart } from './components/ForecastChart'
import { ScenarioControls } from './components/ScenarioControls'
import { useSimulation } from './hooks/useSimulation'
import type { NodeId } from './types/metrics'
import { buildComparisonRows } from './simulation/engine'

const ADVANCED_VIEW_URL = 'https://biotech-hackathon-wine.vercel.app/'

function App() {
  const { state, scenario, setScenario } = useSimulation('normal')
  const [selectedNode, setSelectedNode] = useState<NodeId>('node1')
  const [showComparison, setShowComparison] = useState(false)
  const [showForecast, setShowForecast] = useState(false)

  const comparisonRows = buildComparisonRows(state)

  return (
    <div className="app-root">
      <header className="view-tabs">
        <a
          href={ADVANCED_VIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="view-tab view-tab--link"
        >
          Switch to Advanced View
        </a>
      </header>
      <div className="standard-view-content">
    <DashboardShell
      top={<TopOverview global={state.global} />}
      middle={
        <>
          <ProcessFlow
            state={state}
            selectedNode={selectedNode}
            onSelectNode={setSelectedNode}
          />
          <ScenarioControls
            scenario={scenario}
            onChangeScenario={setScenario}
          />
        </>
      }
      bottom={
        <>
          <NodeDetails
            state={state}
            selectedNode={selectedNode}
          />
          <ComparisonTable
            rows={comparisonRows}
            expanded={showComparison}
            onToggle={() => setShowComparison((prev) => !prev)}
          />
          <ForecastChart
            expanded={showForecast}
            onToggle={() => setShowForecast((prev) => !prev)}
          />
        </>
      }
    />
      </div>
    </div>
  )
}

export default App
