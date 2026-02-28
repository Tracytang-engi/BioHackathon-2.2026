export interface ForecastPoint {
  hour: number
  withTreatment: number
  withoutTreatment: number
}

const TOC_WITH_TREATMENT_BASE = 8.5
const TOC_WITH_TREATMENT_JITTER = 2.5
const TOC_WITHOUT_TREATMENT_START = 45
const TOC_WITHOUT_TREATMENT_END = 140
const FORECAST_TOTAL_HOURS = 30 * 24 // 30 days
const FORECAST_STEP_HOURS = 6 // 6h per point

/**
 * Deterministic pseudo-random for reproducible curves (optional: use seed)
 */
function seededNoise(seed: number): number {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

/**
 * Generate TOC (mg/L) forecast for 30 days with 6h resolution.
 * - With treatment: stable ~6–15 mg/L (closed-loop performance)
 * - Without treatment: rises from ~45 to ~120–150 mg/L (biofouling, organic buildup)
 */
export function generateForecastData(): ForecastPoint[] {
  const data: ForecastPoint[] = []

  for (let h = 0; h <= FORECAST_TOTAL_HOURS; h += FORECAST_STEP_HOURS) {
    // With treatment: small fluctuation around 8.5, stay in 6–15
    const noise = (seededNoise(h * 0.1) - 0.5) * 2 * TOC_WITH_TREATMENT_JITTER
    const withTreatment = Math.max(
      6,
      Math.min(15, TOC_WITH_TREATMENT_BASE + noise),
    )

    // Without treatment: exponential growth from 45 to ~140 over 30 days
    const days = h / 24
    const totalDays = FORECAST_TOTAL_HOURS / 24
    const growth = Math.exp(0.25 * days)
    const maxGrowth = Math.exp(0.25 * totalDays)
    const normalized = (growth - 1) / (maxGrowth - 1)
    const withoutTreatment =
      TOC_WITHOUT_TREATMENT_START +
      normalized * (TOC_WITHOUT_TREATMENT_END - TOC_WITHOUT_TREATMENT_START) +
      (seededNoise(h * 0.2) - 0.5) * 8

    data.push({
      hour: h,
      withTreatment: Math.round(withTreatment * 10) / 10,
      withoutTreatment: Math.round(Math.max(45, withoutTreatment) * 10) / 10,
    })
  }

  return data
}
