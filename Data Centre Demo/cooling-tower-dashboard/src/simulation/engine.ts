import {
  type SimulationState,
  type Scenario,
  type ComparisonRow,
} from '../types/metrics'
import {
  clamp,
  DELTAP_BASE,
  DELTAP_JITTER,
  DELTAP_TREND_FACTOR_NORMAL,
  DELTAP_TREND_FACTOR_OVERDOSE,
  FLOW_RATE_BASE,
  FLOW_RATE_JITTER,
  MAX_HISTORY_POINTS,
  ORP_INLET_BASE,
  ORP_INLET_JITTER,
  ORP_NODE1_OUTLET_RED_THRESHOLD,
  ORP_NODE1_OUTLET_TARGET_MAX,
  ORP_NODE1_OUTLET_TARGET_MIN,
  RISK_DELTAP_WEIGHT,
  RISK_ORP_WEIGHT,
  RISK_TDS_WEIGHT,
  RISK_TOC_WEIGHT,
  TEMP_INLET_BASE,
  TEMP_INLET_JITTER,
  TDS_INLET_BASE,
  TDS_INLET_JITTER,
  TDS_REJECTION_BASE_NORMAL,
  TDS_REJECTION_BASE_OVERDOSE,
  TOC_INLET_BASE,
  TOC_INLET_JITTER,
  TOC_REMOVAL_BASE_NORMAL,
  TOC_REMOVAL_BASE_OVERDOSE,
  WATER_RECOVERY_BASE_NORMAL,
  WATER_RECOVERY_BASE_OVERDOSE,
  mapDeltaPToBiofoulingRisk,
  mapRiskToStatus,
  jitter,
} from './constants'

function randomAround(base: number, spread: number): number {
  return jitter(base, spread)
}

export function createInitialState(scenario: Scenario): SimulationState {
  const inletTemperatureC = randomAround(TEMP_INLET_BASE, TEMP_INLET_JITTER)
  const inletORP_mV = randomAround(ORP_INLET_BASE, ORP_INLET_JITTER)
  const inletTOC_mgL = randomAround(TOC_INLET_BASE, TOC_INLET_JITTER)
  const inletTDS_mgL = randomAround(TDS_INLET_BASE, TDS_INLET_JITTER)

  const baseTocRemoval =
    scenario === 'normal' ? TOC_REMOVAL_BASE_NORMAL : TOC_REMOVAL_BASE_OVERDOSE
  const baseTdsRejection =
    scenario === 'normal'
      ? TDS_REJECTION_BASE_NORMAL
      : TDS_REJECTION_BASE_OVERDOSE

  const outletORP_mV =
    scenario === 'normal'
      ? randomAround(
          (ORP_NODE1_OUTLET_TARGET_MIN + ORP_NODE1_OUTLET_TARGET_MAX) / 2,
          20,
        )
      : randomAround(ORP_NODE1_OUTLET_RED_THRESHOLD + 50, 40)

  const oxidantNeutralizationEfficiencyPercent = clamp(
    ((inletORP_mV - outletORP_mV) / inletORP_mV) * 100,
    0,
    100,
  )

  const deltaP_currentBar = randomAround(DELTAP_BASE, DELTAP_JITTER)

  const outletTOC_mgL = clamp(
    inletTOC_mgL * (1 - baseTocRemoval / 100),
    0,
    inletTOC_mgL,
  )

  const permeateTDS_mgL = clamp(
    inletTDS_mgL * (1 - baseTdsRejection / 100),
    5,
    inletTDS_mgL,
  )

  const tocRemovalPercent = clamp(
    ((inletTOC_mgL - outletTOC_mgL) / inletTOC_mgL) * 100,
    0,
    100,
  )

  const saltRejectionPercent = clamp(
    ((inletTDS_mgL - permeateTDS_mgL) / inletTDS_mgL) * 100,
    0,
    100,
  )

  const waterRecoveryPercent =
    scenario === 'normal'
      ? WATER_RECOVERY_BASE_NORMAL
      : WATER_RECOVERY_BASE_OVERDOSE

  const totalOrganicRemovalPercent = tocRemovalPercent
  const saltReductionPercent = saltRejectionPercent
  const waterReuseEfficiencyPercent = waterRecoveryPercent

  const deltaPTrendScore = (deltaP_currentBar - DELTAP_BASE + 0.3) * 100
  const orpScore =
    outletORP_mV <= ORP_NODE1_OUTLET_TARGET_MAX
      ? 20
      : clamp(((outletORP_mV - ORP_NODE1_OUTLET_TARGET_MAX) / 400) * 100, 0, 100)
  const tocScore = clamp(100 - totalOrganicRemovalPercent, 0, 100)
  const tdsScore = clamp(100 - saltReductionPercent, 0, 100)

  const coolingWaterRiskScore = clamp(
    RISK_ORP_WEIGHT * orpScore +
      RISK_TOC_WEIGHT * tocScore +
      RISK_TDS_WEIGHT * tdsScore +
      RISK_DELTAP_WEIGHT * deltaPTrendScore,
    0,
    100,
  )

  const systemStatus = mapRiskToStatus(coolingWaterRiskScore)

  const biofoulingRiskLevel = mapDeltaPToBiofoulingRisk(
    deltaP_currentBar,
    scenario,
  )

  const flowRate_m3h = randomAround(FLOW_RATE_BASE, FLOW_RATE_JITTER)

  return {
    tick: 0,
    scenario,
    global: {
      coolingWaterRiskScore,
      systemStatus,
      totalOrganicRemovalPercent,
      saltReductionPercent,
      waterReuseEfficiencyPercent,
      biofoulingRiskLevel,
    },
    node1: {
      inletTemperatureC,
      inletORP_mV,
      outletORP_mV,
      oxidantNeutralizationEfficiencyPercent,
    },
    node2: {
      deltaP_currentBar,
      deltaP_history: [{ tick: 0, valueBar: deltaP_currentBar }],
      biofilmRiskIndex: clamp(deltaPTrendScore, 0, 100),
      epsDegradationPercent:
        scenario === 'normal'
          ? randomAround(75, 8)
          : randomAround(55, 10),
    },
    node3: {
      inletTOC_mgL,
      outletTOC_mgL,
      tocRemovalPercent,
      turbidityReductionPercent:
        scenario === 'normal'
          ? randomAround(80, 5)
          : randomAround(60, 8),
      microplasticIndex:
        scenario === 'normal'
          ? randomAround(25, 8)
          : randomAround(55, 10),
    },
    node4: {
      inletTDS_mgL,
      permeateTDS_mgL,
      saltRejectionPercent,
      flowRate_m3h,
      waterRecoveryPercent,
    },
  }
}

export function generateNextState(
  prev: SimulationState,
  scenario: Scenario,
): SimulationState {
  const tick = prev.tick + 1

  const inletTemperatureC = randomAround(TEMP_INLET_BASE, TEMP_INLET_JITTER)
  const inletORP_mV = randomAround(ORP_INLET_BASE, ORP_INLET_JITTER)
  const inletTOC_mgL = randomAround(TOC_INLET_BASE, TOC_INLET_JITTER)
  const inletTDS_mgL = randomAround(TDS_INLET_BASE, TDS_INLET_JITTER)

  const baseTocRemoval =
    scenario === 'normal' ? TOC_REMOVAL_BASE_NORMAL : TOC_REMOVAL_BASE_OVERDOSE
  const baseTdsRejection =
    scenario === 'normal'
      ? TDS_REJECTION_BASE_NORMAL
      : TDS_REJECTION_BASE_OVERDOSE

  const outletORP_mV =
    scenario === 'normal'
      ? randomAround(
          (ORP_NODE1_OUTLET_TARGET_MIN + ORP_NODE1_OUTLET_TARGET_MAX) / 2,
          30,
        )
      : randomAround(ORP_NODE1_OUTLET_RED_THRESHOLD + 80, 60)

  const oxidantNeutralizationEfficiencyPercent = clamp(
    ((inletORP_mV - outletORP_mV) / inletORP_mV) * 100,
    0,
    100,
  )

  const trendFactor =
    scenario === 'normal'
      ? DELTAP_TREND_FACTOR_NORMAL
      : DELTAP_TREND_FACTOR_OVERDOSE

  const deltaP_base = prev.node2.deltaP_currentBar + trendFactor
  const deltaP_currentBar = clamp(
    randomAround(deltaP_base, DELTAP_JITTER),
    0.6,
    2.0,
  )

  const newHistory = [
    ...prev.node2.deltaP_history,
    { tick, valueBar: deltaP_currentBar },
  ].slice(-MAX_HISTORY_POINTS)

  const outletTOC_mgL = clamp(
    inletTOC_mgL * (1 - baseTocRemoval / 100),
    0,
    inletTOC_mgL,
  )

  const permeateTDS_mgL = clamp(
    inletTDS_mgL * (1 - baseTdsRejection / 100),
    5,
    inletTDS_mgL,
  )

  const tocRemovalPercent = clamp(
    ((inletTOC_mgL - outletTOC_mgL) / inletTOC_mgL) * 100,
    0,
    100,
  )

  const saltRejectionPercent = clamp(
    ((inletTDS_mgL - permeateTDS_mgL) / inletTDS_mgL) * 100,
    0,
    100,
  )

  const waterRecoveryPercent =
    scenario === 'normal'
      ? jitter(WATER_RECOVERY_BASE_NORMAL, 3)
      : jitter(WATER_RECOVERY_BASE_OVERDOSE, 4)

  const totalOrganicRemovalPercent = tocRemovalPercent
  const saltReductionPercent = saltRejectionPercent
  const waterReuseEfficiencyPercent = clamp(waterRecoveryPercent, 40, 95)

  const deltaPTrendScore =
    newHistory.length >= 2
      ? clamp(
          (newHistory[newHistory.length - 1]!.valueBar -
            newHistory[0]!.valueBar +
            0.3) *
            100,
          0,
          100,
        )
      : 0

  const orpScore =
    outletORP_mV <= ORP_NODE1_OUTLET_TARGET_MAX
      ? 20
      : clamp(((outletORP_mV - ORP_NODE1_OUTLET_TARGET_MAX) / 400) * 100, 0, 100)
  const tocScore = clamp(100 - totalOrganicRemovalPercent, 0, 100)
  const tdsScore = clamp(100 - saltReductionPercent, 0, 100)

  const coolingWaterRiskScore = clamp(
    RISK_ORP_WEIGHT * orpScore +
      RISK_TOC_WEIGHT * tocScore +
      RISK_TDS_WEIGHT * tdsScore +
      RISK_DELTAP_WEIGHT * deltaPTrendScore,
    0,
    100,
  )

  const systemStatus = mapRiskToStatus(coolingWaterRiskScore)

  const biofoulingRiskLevel = mapDeltaPToBiofoulingRisk(
    deltaP_currentBar,
    scenario,
  )

  const flowRate_m3h = clamp(
    randomAround(FLOW_RATE_BASE, FLOW_RATE_JITTER),
    80,
    260,
  )

  return {
    tick,
    scenario,
    global: {
      coolingWaterRiskScore,
      systemStatus,
      totalOrganicRemovalPercent,
      saltReductionPercent,
      waterReuseEfficiencyPercent,
      biofoulingRiskLevel,
    },
    node1: {
      inletTemperatureC,
      inletORP_mV,
      outletORP_mV,
      oxidantNeutralizationEfficiencyPercent,
    },
    node2: {
      deltaP_currentBar,
      deltaP_history: newHistory,
      biofilmRiskIndex: deltaPTrendScore,
      epsDegradationPercent:
        scenario === 'normal'
          ? clamp(prev.node2.epsDegradationPercent + jitter(0, 2), 60, 95)
          : clamp(prev.node2.epsDegradationPercent + jitter(-1.5, 3), 40, 75),
    },
    node3: {
      inletTOC_mgL,
      outletTOC_mgL,
      tocRemovalPercent,
      turbidityReductionPercent:
        scenario === 'normal'
          ? clamp(prev.node3.turbidityReductionPercent + jitter(0, 2), 65, 95)
          : clamp(prev.node3.turbidityReductionPercent + jitter(-2, 3), 40, 80),
      microplasticIndex:
        scenario === 'normal'
          ? clamp(prev.node3.microplasticIndex + jitter(0, 2), 10, 40)
          : clamp(prev.node3.microplasticIndex + jitter(2, 4), 35, 85),
    },
    node4: {
      inletTDS_mgL,
      permeateTDS_mgL,
      saltRejectionPercent,
      flowRate_m3h,
      waterRecoveryPercent: waterReuseEfficiencyPercent,
    },
  }
}

export function buildComparisonRows(state: SimulationState): ComparisonRow[] {
  const {
    node1,
    node3,
    node4,
  } = state

  return [
    {
      parameter: 'ORP',
      inlet: node1.inletORP_mV,
      finalOutlet: node1.outletORP_mV,
      removalPercent: clamp(
        ((node1.inletORP_mV - node1.outletORP_mV) / node1.inletORP_mV) * 100,
        0,
        100,
      ),
      unit: 'mV',
    },
    {
      parameter: 'TOC',
      inlet: node3.inletTOC_mgL,
      finalOutlet: node3.outletTOC_mgL,
      removalPercent: state.node3.tocRemovalPercent,
      unit: 'mg/L',
    },
    {
      parameter: 'TDS',
      inlet: node4.inletTDS_mgL,
      finalOutlet: node4.permeateTDS_mgL,
      removalPercent: state.node4.saltRejectionPercent,
      unit: 'mg/L',
    },
    {
      parameter: 'Turbidity',
      inlet: 100,
      finalOutlet: clamp(
        100 - state.node3.turbidityReductionPercent,
        0,
        100,
      ),
      removalPercent: state.node3.turbidityReductionPercent,
      unit: 'NTU (rel.)',
    },
    {
      parameter: 'Temperature',
      inlet: state.node1.inletTemperatureC,
      finalOutlet: clamp(state.node1.inletTemperatureC - 3, 0, 100),
      removalPercent: clamp(
        (3 / Math.max(state.node1.inletTemperatureC, 1)) * 100,
        0,
        100,
      ),
      unit: '°C',
    },
  ]
}

