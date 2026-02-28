# Intelligent Multi-Stage Cooling Tower Water Treatment Dashboard

A high-fidelity **front-end demo** for an environmental intelligence system: real-time monitoring and visualisation of a 4-stage cooling tower water treatment journey. No backend — data is simulated and refreshed every 5 seconds. Dark industrial theme, ESG-focused, suitable for competitions or stakeholder demos.

**智能多级冷却塔水处理仪表盘**：纯前端演示，实时展示四级处理流程与关键指标；数据每 5 秒模拟刷新，深色工业风，面向 ESG 与竞赛展示。

---

## Features

- **Global overview** — Cooling Water Risk Score (0–100), System Status (Stable / Warning / Critical), Total Organic Removal %, Salt Reduction %, Water Reuse Efficiency %, Biofouling Risk Level.
- **4-stage process flow** — Horizontal diagram: Inlet → Pre-treatment & Quenching → Enzyme Stage A (Anti-Biofouling) → Enzyme Stage B (Degradation) → Closed-Loop RO Desalination → Reused Water. Clickable nodes with status colour (green/yellow/red) and animated water flow.
- **Node details** — Per-node metrics: ORP, ΔP time series, TOC/turbidity before–after, desalination efficiency and water recovery.
- **Full treatment comparison** — Toggle table: Parameter | Inlet | Final Outlet | Removal % (ORP, TOC, TDS, Turbidity, Temperature).
- **Scenario simulation** — **Normal Operation** vs **Chemical Overdose**; overdose raises ORP, TOC, risk score and shifts node colours to yellow/red.
- **30-day forecast** — Animated dual-line chart (TOC): *with treatment* vs *without treatment* over 30 days (6 h per point).
- **Advanced view** — “Switch to Advanced View” opens [BioSentinel](https://biotech-hackathon-wine.vercel.app/) in a new tab.

---

## Tech stack

- **React 19** + **TypeScript** + **Vite 7**
- **Recharts** for gauges, line/bar/area charts
- Deployable on **Vercel** (Framework Preset: Vite; Root Directory: `Data Centre Demo/cooling-tower-dashboard` if repo root is parent)

---

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. `http://localhost:5173`).

**Build for production:**

```bash
npm run build
```

Output is in `dist/`.

---

## Deploy (Vercel)

1. Import the repo (e.g. [BioHackathon-2.2026](https://github.com/Tracytang-engi/BioHackathon-2.2026)).
2. Set **Root Directory** to `Data Centre Demo/cooling-tower-dashboard`.
3. **Framework Preset**: Vite. Build: `npm run build`. Output: `dist`.
4. Deploy.

---

## Repo structure (when dashboard is in a subfolder)

If this app lives at `Data Centre Demo/cooling-tower-dashboard` in the repo, point Vercel (or any host) at that folder as the project root.

---

## License

Demo for environmental technology / BioHackathon use.
