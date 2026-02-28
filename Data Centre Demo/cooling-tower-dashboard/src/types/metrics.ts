export type Scenario = 'normal' | 'overdose'

export type SystemStatus = 'Stable' | 'Warning' | 'Critical'

export type BiofoulingRiskLevel = 'Low' | 'Medium' | 'High'

export type NodeId = 'node1' | 'node2' | 'node3' | 'node4'

export interface GlobalMetrics {
  coolingWaterRiskScore: number // 0–100
  systemStatus: SystemStatus
  totalOrganicRemovalPercent: number
  saltReductionPercent: number
  waterReuseEfficiencyPercent: number
  biofoulingRiskLevel: BiofoulingRiskLevel
}

export interface Node1Metrics {
  inletTemperatureC: number
  inletORP_mV: number
  outletORP_mV: number
  oxidantNeutralizationEfficiencyPercent: number
}

export interface DeltaPPoint {
  tick: number
  valueBar: number
}

export interface Node2Metrics {
  deltaP_currentBar: number
  deltaP_history: DeltaPPoint[]
  biofilmRiskIndex: number // 0–100
  epsDegradationPercent: number
}

export interface Node3Metrics {
  inletTOC_mgL: number
  outletTOC_mgL: number
  tocRemovalPercent: number
  turbidityReductionPercent: number
  microplasticIndex: number // 0–100 indicator
}

export interface Node4Metrics {
  inletTDS_mgL: number
  permeateTDS_mgL: number
  saltRejectionPercent: number
  flowRate_m3h: number
  waterRecoveryPercent: number
}

export interface ComparisonRow {
  parameter: 'ORP' | 'TOC' | 'TDS' | 'Turbidity' | 'Temperature'
  inlet: number
  finalOutlet: number
  removalPercent: number
  unit: string
}

export interface ComparisonMetrics {
  rows: ComparisonRow[]
}

export interface SimulationState {
  tick: number
  scenario: Scenario
  global: GlobalMetrics
  node1: Node1Metrics
  node2: Node2Metrics
  node3: Node3Metrics
  node4: Node4Metrics
}

