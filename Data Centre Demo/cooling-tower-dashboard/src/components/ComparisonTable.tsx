import type { ComparisonRow } from '../types/metrics'

interface ComparisonTableProps {
  rows: ComparisonRow[]
  expanded: boolean
  onToggle: () => void
}

export function ComparisonTable({
  rows,
  expanded,
  onToggle,
}: ComparisonTableProps) {
  const buttonLabel = expanded
    ? 'Hide Full Treatment Comparison'
    : 'Show Full Treatment Comparison'

  return (
    <div className="comparison-block">
      <div className="comparison-header">
        <button
          type="button"
          className="comparison-toggle-button"
          onClick={onToggle}
        >
          {buttonLabel}
        </button>
      </div>
      {expanded && (
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Inlet</th>
                <th>Final Outlet</th>
                <th>Removal %</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const removalClass =
                  row.removalPercent >= 75
                    ? 'removal-good'
                    : row.removalPercent >= 50
                      ? 'removal-medium'
                      : 'removal-poor'

                return (
                  <tr key={row.parameter}>
                    <td>
                      <div className="comparison-parameter">
                        <div className="comparison-parameter-name">
                          {row.parameter}
                        </div>
                        <div className="comparison-parameter-unit">
                          {row.unit}
                        </div>
                      </div>
                    </td>
                    <td>{row.inlet.toFixed(1)}</td>
                    <td>{row.finalOutlet.toFixed(1)}</td>
                    <td className={removalClass}>
                      {row.removalPercent.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

