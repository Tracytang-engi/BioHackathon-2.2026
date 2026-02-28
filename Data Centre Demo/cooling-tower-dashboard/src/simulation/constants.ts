import type { BiofoulingRiskLevel, SystemStatus } from '../types/metrics'

export const SIMULATION_TICK_MS = 5000
export const MAX_HISTORY_POINTS = 24

// Temperature (°C)
export const TEMP_INLET_BASE = 35
export const TEMP_INLET_JITTER = 2

// ORP (mV)
export const ORP_INLET_BASE = 460
export const ORP_INLET_JITTER = 40

export const ORP_NODE1_OUTLET_TARGET_MIN = 250
export const ORP_NODE1_OUTLET_TARGET_MAX = 350
export const ORP_NODE1_OUTLET_RED_THRESHOLD = 650

// ΔP (bar)
export const DELTAP_BASE = 1.0
export const DELTAP_JITTER = 0.06
export const DELTAP_TREND_FACTOR_NORMAL = 0.0
export const DELTAP_TREND_FACTOR_OVERDOSE = 0.03

// TOC (mg/L)
export const TOC_INLET_BASE = 24
export const TOC_INLET_JITTER = 4

export const TOC_REMOVAL_BASE_NORMAL = 70 // %
export const TOC_REMOVAL_BASE_OVERDOSE = 45 // %

// TDS (mg/L)
export const TDS_INLET_BASE = 900
export const TDS_INLET_JITTER = 150

export const TDS_REJECTION_BASE_NORMAL = 88 // %
export const TDS_REJECTION_BASE_OVERDOSE = 78 // %

// Flow & recovery
export const FLOW_RATE_BASE = 180 // m3/h
export const FLOW_RATE_JITTER = 20

export const WATER_RECOVERY_BASE_NORMAL = 80 // %
export const WATER_RECOVERY_BASE_OVERDOSE = 70 // %

// Risk scoring weights
export const RISK_ORP_WEIGHT = 0.3
export const RISK_TOC_WEIGHT = 0.25
export const RISK_TDS_WEIGHT = 0.2
export const RISK_DELTAP_WEIGHT = 0.25

export function mapRiskToStatus(score: number): SystemStatus {
  if (score < 40) return 'Stable'
  if (score < 70) return 'Warning'
  return 'Critical'
}

export function mapDeltaPToBiofoulingRisk(deltaP: number, scenario: 'normal' | 'overdose'): BiofoulingRiskLevel {
  if (deltaP < 1.1 && scenario === 'normal') return 'Low'
  if (deltaP < 1.2) return 'Medium'
  return 'High'
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function jitter(value: number, magnitude: number): number {
  const delta = (Math.random() * 2 - 1) * magnitude
  return value + delta
}

