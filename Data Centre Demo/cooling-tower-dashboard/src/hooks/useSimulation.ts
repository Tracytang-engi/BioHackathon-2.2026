import { useEffect, useRef, useState } from 'react'
import type { Scenario, SimulationState } from '../types/metrics'
import { SIMULATION_TICK_MS } from '../simulation/constants'
import { createInitialState, generateNextState } from '../simulation/engine'

interface UseSimulationResult {
  state: SimulationState
  scenario: Scenario
  setScenario: (scenario: Scenario) => void
}

export function useSimulation(
  initialScenario: Scenario = 'normal',
): UseSimulationResult {
  const [scenario, setScenario] = useState<Scenario>(initialScenario)
  const [state, setState] = useState<SimulationState>(() =>
    createInitialState(initialScenario),
  )

  const scenarioRef = useRef<Scenario>(scenario)
  scenarioRef.current = scenario

  useEffect(() => {
    setState(createInitialState(scenario))
  }, [scenario])

  useEffect(() => {
    const id = setInterval(() => {
      setState((prev) => generateNextState(prev, scenarioRef.current))
    }, SIMULATION_TICK_MS)

    return () => clearInterval(id)
  }, [])

  return { state, scenario, setScenario }
}

