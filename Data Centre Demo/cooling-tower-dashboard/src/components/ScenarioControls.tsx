import type { Scenario } from '../types/metrics'

interface ScenarioControlsProps {
  scenario: Scenario
  onChangeScenario: (scenario: Scenario) => void
}

export function ScenarioControls({
  scenario,
  onChangeScenario,
}: ScenarioControlsProps) {
  const isNormal = scenario === 'normal'

  return (
    <div className="scenario-controls">
      <div className="scenario-label">
        Operating Scenarios
      </div>
      <div className="scenario-buttons">
        <button
          type="button"
          className={
            isNormal
              ? 'scenario-button scenario-button--active'
              : 'scenario-button'
          }
          onClick={() => onChangeScenario('normal')}
        >
          Normal Operation
        </button>
        <button
          type="button"
          className={
            !isNormal
              ? 'scenario-button scenario-button--active scenario-button--alert'
              : 'scenario-button scenario-button--alert'
          }
          onClick={() => onChangeScenario('overdose')}
        >
          Chemical Overdose Scenario
        </button>
      </div>
    </div>
  )
}

