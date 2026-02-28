import type { ReactNode } from 'react'

interface DashboardShellProps {
  top: ReactNode
  middle: ReactNode
  bottom: ReactNode
}

export function DashboardShell({ top, middle, bottom }: DashboardShellProps) {
  return (
    <div className="dashboard-root">
      <section className="dashboard-top">
        {top}
      </section>
      <section className="dashboard-middle">
        {middle}
      </section>
      <section className="dashboard-bottom">
        {bottom}
      </section>
    </div>
  )
}

