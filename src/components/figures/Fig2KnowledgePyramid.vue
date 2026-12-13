<template>
  <svg
    viewBox="0 0 880 310"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Figure 2: 三层知识库金字塔：底层原始论文、中层隔离 Notes、顶层 Metadata 检索"
  >
    <defs>
      <filter id="pyr-shadow" x="-6%" y="-8%" width="112%" height="124%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.06" />
      </filter>
      <marker
        id="pyr-teal"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#0f766e" />
      </marker>
      <marker
        id="pyr-amber"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.4 L 8.6 5 L 0 8.6 z" fill="#b45309" />
      </marker>
    </defs>

    <rect x="0.5" y="0.5" width="879" height="309" rx="10" fill="#ffffff" />

    <!-- Top Tier (Apex): Metadata & Structured Search Index -->
    <g filter="url(#pyr-shadow)">
      <polygon
        points="314,26 566,26 611,98 269,98"
        fill="#f1f5fe"
        stroke="#2f64ea"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <text
        x="440"
        y="58"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="15.5"
        font-weight="700"
        fill="#184bd7"
      >
        Metadata 与检索索引
      </text>
      <text
        x="440"
        y="80"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12"
        font-weight="500"
        fill="#153da9"
      >
        189 Benchmark · 547 管线
      </text>
    </g>

    <!-- Middle Isolation Pill & Dashed Barrier -->
    <rect x="398" y="102" width="84" height="20" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1" />
    <text
      x="440"
      y="116"
      text-anchor="middle"
      font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
      font-size="11"
      font-weight="600"
      fill="#be123c"
    >
      双向隔离
    </text>
    <line x1="440" y1="122" x2="440" y2="202" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3.5,3.5" />

    <!-- Middle Tier: Curated Notes (Builder Notes | Judge Notes) -->
    <g filter="url(#pyr-shadow)">
      <polygon
        points="253,126 433,126 433,198 207,198"
        fill="#f0fdfa"
        stroke="#0f766e"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <text
        x="332"
        y="167"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="15"
        font-weight="700"
        fill="#0f766e"
      >
        造题 Notes
      </text>

      <polygon
        points="447,126 627,126 673,198 447,198"
        fill="#fffbeb"
        stroke="#b45309"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <text
        x="548"
        y="167"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="15"
        font-weight="700"
        fill="#b45309"
      >
        评审 Notes
      </text>
    </g>

    <!-- Left & Right Agent Callouts pointing into their isolated Notes halves -->
    <g filter="url(#pyr-shadow)">
      <rect x="46" y="142" width="118" height="40" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.5" />
      <text
        x="105"
        y="167"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13"
        font-weight="700"
        fill="#0f766e"
      >
        造题 Agent
      </text>
    </g>
    <line x1="164" y1="162" x2="218" y2="162" stroke="#0f766e" stroke-width="1.7" marker-end="url(#pyr-teal)" />

    <g filter="url(#pyr-shadow)">
      <rect x="716" y="142" width="118" height="40" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="1.5" />
      <text
        x="775"
        y="167"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="13"
        font-weight="700"
        fill="#b45309"
      >
        裁判 Agent
      </text>
    </g>
    <line x1="716" y1="162" x2="662" y2="162" stroke="#b45309" stroke-width="1.7" marker-end="url(#pyr-amber)" />

    <!-- Bottom Tier (Base): Raw Papers & Sources -->
    <g filter="url(#pyr-shadow)">
      <polygon
        points="197,214 683,214 727,286 153,286"
        fill="#f8fafc"
        stroke="#94a3b8"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
      <text
        x="440"
        y="246"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="15.5"
        font-weight="700"
        fill="#0f172a"
      >
        原始论文与资料
      </text>
      <text
        x="440"
        y="269"
        text-anchor="middle"
        font-family="ui-sans-serif, system-ui, PingFang SC, sans-serif"
        font-size="12"
        font-weight="500"
        fill="#475569"
      >
        论文 · 代码 · 数据集
      </text>
    </g>
  </svg>
</template>
